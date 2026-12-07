/**
 * Mock API 路由表：路徑與回應格式和原本的 REST API 一致，
 * 讓前端程式碼不需要任何修改就能在純前端（GitHub Pages）運作。
 */
import {
  Announcement,
  db,
  DEPARTMENTS,
  formOptions,
  FUNCTIONS,
  Group,
  MENUS,
  PAGES,
  persist,
  session,
  User,
} from "./db";
import {
  blank,
  daysFromNow,
  fail,
  like,
  nextId,
  ok,
  stamp,
  str,
  toPage,
  WarningError,
  ymd,
} from "./utils";

type Query = Record<string, unknown>;
type Body = Record<string, unknown>;
export interface MockRequest {
  params: Record<string, string>;
  query: Query;
  body: Body;
}
type Handler = (req: MockRequest) => unknown;

const routes: { method: string; pattern: RegExp; keys: string[]; handler: Handler }[] = [];

const on = (method: string, path: string, handler: Handler) => {
  const keys: string[] = [];
  const pattern = new RegExp(
    "^" +
      path.replace(/:([\w-]+)/g, (_, k) => {
        keys.push(k);
        return "([^/]+)";
      }) +
      "/?$"
  );
  routes.push({ method, pattern, keys, handler });
};

export const match = (method: string, path: string) => {
  for (const r of routes) {
    if (r.method !== method) continue;
    const m = path.match(r.pattern);
    if (m) {
      const params: Record<string, string> = {};
      r.keys.forEach((k, i) => (params[k] = decodeURIComponent(m[i + 1])));
      return { handler: r.handler, params };
    }
  }
  return null;
};

/* ---------------- 共用 ---------------- */

const codeOptions = (codeType: string) =>
  db.codes
    .filter((c) => c.codeType === codeType)
    .sort((a, b) => Number(a.seqno) - Number(b.seqno))
    .map((c) => ({ label: c.codeDesc, value: c.code }));

const codeDesc = (codeType: string, code: string) =>
  db.codes.find((c) => c.codeType === codeType && c.code === code)?.codeDesc ?? "";

const currentUser = (): User => {
  const id = session.get();
  const u = db.users.find((x) => x.id === id);
  if (!u) throw new UnauthorizedError();
  return u;
};

class UnauthorizedError extends Error {}

const need = (v: unknown, msg: string) => {
  if (blank(v)) throw new WarningError(msg);
};

const deptOptions = (type: keyof typeof DEPARTMENTS) =>
  DEPARTMENTS[type].map(([value, label]) => ({ value, label }));

/* ---------------- 登入 ---------------- */

const captchaStore = new Map<string, string>();

const captchaSvg = (code: string) => {
  const chars = code
    .split("")
    .map((c, i) => {
      const rotate = ((i * 37) % 30) - 15;
      return `<text x="${14 + i * 20}" y="27" transform="rotate(${rotate} ${
        14 + i * 20
      } 20)" font-family="monospace" font-size="22" font-weight="700" fill="#24408e">${c}</text>`;
    })
    .join("");
  const lines = Array.from({ length: 4 }, (_, i) => {
    const y1 = 6 + i * 8;
    const y2 = 34 - i * 7;
    return `<line x1="0" y1="${y1}" x2="110" y2="${y2}" stroke="#9bb0e6" stroke-width="1"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="110" height="38" viewBox="0 0 110 38"><rect width="110" height="38" rx="4" fill="#eef2fb"/>${lines}${chars}</svg>`;
};

on("GET", "/auth/is-alive", () => ok({ alive: !!session.get() }));

on("GET", "/auth/login/preload", () => ok({ agencyOptions: codeOptions("AGENCY") }));

on("GET", "/auth/captcha/code", () => {
  const code = String(Math.floor(1000 + Math.random() * 9000));
  const token = nextId("CAP");
  captchaStore.set(token, code);
  // 方便自動化測試讀取驗證碼（不影響畫面）
  (window as unknown as { __demoCaptcha?: string }).__demoCaptcha = code;
  return ok({ encryptedCaptchaCode: token });
});

on("GET", "/auth/captcha", (req) => {
  const code = captchaStore.get(str(req.query.enc)) ?? "0000";
  return new Blob([captchaSvg(code)], { type: "image/svg+xml" });
});

on("POST", "/auth/login", ({ body }) => {
  const expected = captchaStore.get(str(body.encryptedCaptchaCode));
  if (!expected || expected !== str(body.captchaCode)) {
    return fail("500", "驗證碼錯誤，請確認驗證碼是否有填錯。");
  }
  let secret = "";
  try {
    secret = decodeURIComponent(escape(atob(str(body.secret))));
  } catch {
    secret = "";
  }
  const u = db.users.find(
    (x) =>
      x.loginId.toLowerCase() === str(body.loginId).toLowerCase() &&
      x.agencyCode === str(body.agencyCode)
  );
  if (!u || u.secret !== secret) {
    return fail("500", "帳號或密碼不正確，請重新輸入。(亦請確認所屬單位是否正確)");
  }
  if (u.status === "N") return fail("500", "此帳號已停用，請聯絡管理員");
  session.set(u.id);
  return ok(null);
});

on("GET", "/auth/logout", () => {
  session.set(null);
  return fail("401", null);
});

on("GET", "/auth/apps", () => {
  const u = currentUser();
  return ok({ appCodes: ["DEMO"], userId: u.id, isChangeSecret: "N", closeable: "Y" });
});

on("GET", "/auth/login-info", () => {
  const u = currentUser();
  const group = db.groups.find((g) => g.id === u.groupCode);
  const granted = group?.authorizationIds ?? [];
  const canSee = (path: string) =>
    path.startsWith("/showcase") || granted.some((id) => id.startsWith(`${path}:`));
  const menus = MENUS.map((m) => ({
    ...m,
    menus: m.menus.filter((c) => canSee(c.pathUrl)),
  })).filter((m) => m.menus.length > 0);
  return ok({
    id: u.id,
    loginId: u.loginId,
    name: u.name,
    menus,
    loginAt: stamp(new Date()),
  });
});

/* ---------------- 首頁儀表板 ---------------- */

on("GET", "/common/dashboard", () => {
  const formAll = 18;
  const formPass = 13;
  const deptAll = 14;
  const deptPass = 11;
  return ok({
    reportStatistic: {
      passCount: formPass,
      notFinishCount: formAll - formPass,
      passPercentage: Math.round((formPass / formAll) * 100),
      notFinishPercentage: 100 - Math.round((formPass / formAll) * 100),
    },
    bankStatistic: {
      passCount: deptPass,
      notFinishCount: deptAll - deptPass,
      passPercentage: Math.round((deptPass / deptAll) * 100),
      notFinishPercentage: 100 - Math.round((deptPass / deptAll) * 100),
    },
    submissionPercentages: [
      { title: "欄位檢核失敗 12 次", percentage: 8 },
      { title: "主管退回 9 次", percentage: 6 },
      { title: "一次通過 131 次", percentage: 86 },
    ],
  });
});

on("GET", "/common/dashboard/rejection/pending-reviews", ({ query }) =>
  ok(toPage(db.pendingReviews, query))
);

on("GET", "/common/dashboard/announcements", ({ query }) => {
  const today = ymd(new Date());
  const list = db.announcements
    .filter((a) => a.status === "Y")
    .filter((a) =>
      query.type === "HIS"
        ? a.endDate !== "" && a.endDate < today
        : a.endDate === "" || a.endDate >= today
    )
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
    .map((a) => ({
      id: a.id,
      title: a.title,
      type: a.type,
      content: a.content,
      startDate: a.startDate.replace(/-/g, "/"),
      endDate: a.endDate ? a.endDate.replace(/-/g, "/") : null,
      attachments: [],
    }));
  return ok(toPage(list, query));
});

/* ---------------- 帳號維護 ---------------- */

const groupTree = () => {
  type Node = Group & { status: string; children: Node[]; click: boolean; toggle: boolean };
  const nodes = new Map<string, Node>(
    db.groups.map((g) => [g.id, { ...g, status: "Y", children: [], click: false, toggle: false }])
  );
  let root: Node | null = null;
  for (const n of nodes.values()) {
    if (!n.parentId) root = n;
    else nodes.get(n.parentId)?.children.push(n);
  }
  const sort = (n: Node) => {
    n.children.sort((a, b) => a.sortSeq - b.sortSeq);
    n.children.forEach(sort);
  };
  if (root) sort(root);
  return root;
};

const groupOptions = () => {
  const root = groupTree();
  if (!root) return [];
  const out = [{ label: root.name, value: root.id }];
  const walk = (t: typeof root, depth: number) => {
    out.push({ label: "-".repeat(depth) + t.name, value: t.id });
    t.children.forEach((c) => walk(c, depth + 1));
  };
  root.children.forEach((c) => walk(c, 0));
  return out;
};

const userStatus = (u: User) => {
  if (u.status === "Y" && u.lockedUntil > Date.now()) {
    const minutes = Math.max(1, Math.ceil((u.lockedUntil - Date.now()) / 60_000));
    return { status: "L", statusName: `已鎖定(${minutes}分鐘後解鎖)` };
  }
  return { status: u.status, statusName: codeDesc("USER_STATUS", u.status) };
};

const toInfo = (u: Omit<User, "logs">, forLog = false) => ({
  id: u.id,
  agencyName: codeDesc("AGENCY", u.agencyCode),
  agencyCode: u.agencyCode,
  unitName: codeDesc("UNIT", u.unitCode),
  unitCode: u.unitCode,
  loginId: u.loginId,
  name: u.name,
  email: u.email,
  phone: u.phone,
  jobTitle: u.jobTitle,
  statusCode: forLog ? codeDesc("USER_STATUS", u.status) : u.status,
  groupCode: forLog ? db.groups.find((g) => g.id === u.groupCode)?.name ?? "" : u.groupCode,
  notify: u.notify,
});

const addLog = (u: User, modifyType: string) => {
  const snapshot: Partial<User> = { ...u };
  delete snapshot.logs;
  u.logs.unshift({
    id: nextId("L"),
    logDate: stamp(new Date()),
    modifyType,
    snapshot: JSON.parse(JSON.stringify(snapshot)),
  });
};

const checkSecret = (secret: string) => {
  const p = db.policy;
  if (secret.length < p.secretMinLength) {
    throw new WarningError(`密碼長度至少需 ${p.secretMinLength} 碼`);
  }
  if (p.enableAlphanumeric === "Y" && !(/[a-zA-Z]/.test(secret) && /\d/.test(secret))) {
    throw new WarningError("密碼需同時包含英文字母與數字");
  }
  if (p.enableCaseSensitive === "Y" && !(/[a-z]/.test(secret) && /[A-Z]/.test(secret))) {
    throw new WarningError("密碼需同時包含大小寫英文字母");
  }
  if (p.enableSpecialChar === "Y" && !/[^a-zA-Z0-9]/.test(secret)) {
    throw new WarningError("密碼需包含特殊字元");
  }
};

const validateAccount = (b: Body, isNew: boolean) => {
  need(b.agencyCode, "資料驗證失敗，公司別為必填欄位。");
  need(b.unitCode, "資料驗證失敗，部門為必填欄位。");
  need(b.loginId, "資料驗證失敗，帳號為必填欄位。");
  if (!/^[A-Za-z0-9_]+$/.test(str(b.loginId))) {
    throw new WarningError("資料驗證失敗，帳號只能包含數字、底線、英文大小寫字母");
  }
  need(b.name, "資料驗證失敗，姓名為必填欄位。");
  need(b.email, "資料驗證失敗，Email 為必填欄位。");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str(b.email))) {
    throw new WarningError("資料驗證失敗，請輸入有效的 Email");
  }
  need(b.statusCode, "資料驗證失敗，帳號狀態為必填欄位。");
  if (isNew) need(b.secret, "資料驗證失敗，密碼為必填欄位。");
};

const findUser = (id: string) => {
  const u = db.users.find((x) => x.id === id);
  if (!u) throw new WarningError("查無帳號資料");
  return u;
};

on("GET", "/auth/accounts/preload", () =>
  ok({
    agencyOptions: codeOptions("AGENCY"),
    unitOptions: codeOptions("UNIT"),
    statusOptions: codeOptions("USER_STATUS"),
    groupOptions: groupOptions(),
    notificationTypeOptions: codeOptions("NOTIFICATION"),
    localBankOptions: deptOptions("LB"),
    foreignBankOptions: deptOptions("FB"),
    chinaBankOptions: deptOptions("CB"),
    isAdmin: "Y",
  })
);

on("GET", "/auth/accounts/default-password", () => {
  const pick = (s: string) => s[Math.floor(Math.random() * s.length)];
  const chars = [
    pick("ABCDEFGHJKLMNPQRSTUVWXYZ"),
    pick("abcdefghijkmnopqrstuvwxyz"),
    pick("23456789"),
    pick("!@#$%&*"),
  ];
  while (chars.length < Math.max(8, db.policy.secretMinLength)) {
    chars.push(pick("abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789"));
  }
  return ok({ secret: chars.sort(() => Math.random() - 0.5).join("") });
});

on("GET", "/auth/accounts", ({ query }) => {
  const list = db.users
    .filter((u) => blank(query.agencyCode) || u.agencyCode === query.agencyCode)
    .filter((u) => blank(query.unitCode) || u.unitCode === query.unitCode)
    .filter((u) => like(u.loginId, query.loginId) && like(u.name, query.name))
    .filter((u) => {
      if (blank(query.statusCode)) return true;
      if (query.statusCode === "L") return u.lockedUntil > Date.now();
      return u.status === query.statusCode;
    })
    .sort((a, b) => (a.unitCode + a.loginId).localeCompare(b.unitCode + b.loginId))
    .map((u) => ({
      id: u.id,
      agencyName: codeDesc("AGENCY", u.agencyCode),
      unitName: codeDesc("UNIT", u.unitCode),
      loginId: u.loginId,
      name: u.name,
      ...userStatus(u),
    }));
  return ok(toPage(list, query));
});

on("GET", "/auth/accounts/:id", ({ params }) => {
  const u = findUser(params.id);
  return ok({ info: toInfo(u), notification: u.notification });
});

on("PUT", "/auth/accounts", ({ body }) => {
  validateAccount(body, true);
  checkSecret(str(body.secret));
  if (db.users.some((u) => u.loginId.toLowerCase() === str(body.loginId).toLowerCase())) {
    throw new WarningError(`已有一組帳號(${str(body.loginId)})存在`);
  }
  const u: User = {
    id: nextId("U"),
    loginId: str(body.loginId),
    secret: str(body.secret),
    name: str(body.name),
    status: str(body.statusCode),
    lockedUntil: 0,
    groupCode: str(body.groupCode),
    agencyCode: str(body.agencyCode),
    unitCode: str(body.unitCode),
    email: str(body.email),
    phone: str(body.phone),
    jobTitle: str(body.jobTitle),
    notify: str(body.notify),
    notification: { notificationTypes: [], localBanks: [], foreignBanks: [], chinaBanks: [] },
    logs: [],
  };
  db.users.push(u);
  addLog(u, "ADD");
  return ok({ id: u.id }, "已存檔");
});

on("POST", "/auth/accounts", ({ body }) => {
  validateAccount(body, false);
  const u = findUser(str(body.id));
  const secret = str(body.secret);
  const newSecret = str(body.newSecret);
  if (secret || newSecret) {
    if (secret !== newSecret) throw new WarningError("新密碼與確認新密碼不一致");
    checkSecret(secret);
    u.secret = secret;
  }
  Object.assign(u, {
    loginId: str(body.loginId),
    name: str(body.name),
    email: str(body.email),
    status: str(body.statusCode),
    groupCode: str(body.groupCode),
    agencyCode: str(body.agencyCode),
    unitCode: str(body.unitCode),
    phone: str(body.phone),
    jobTitle: str(body.jobTitle),
    notify: str(body.notify),
    lockedUntil: 0,
  });
  addLog(u, "MODIFY");
  return ok(null, "已存檔");
});

on("POST", "/auth/accounts/:id/unlock", ({ params }) => {
  const u = findUser(params.id);
  u.lockedUntil = 0;
  addLog(u, "UNLOCK");
  return ok({ statusCode: u.status }, "已解鎖");
});

on("POST", "/auth/accounts/:id/notifications", ({ params, body }) => {
  const types = Array.isArray(body.notificationTypes) ? body.notificationTypes.map(str) : [];
  const codes = Array.isArray(body.bankCodes) ? body.bankCodes.map(str) : [];
  if (!types.length) throw new WarningError("請選擇通知類別");
  if (!codes.length) throw new WarningError("請選擇通知部門");
  const u = findUser(params.id);
  const of = (t: keyof typeof DEPARTMENTS) =>
    codes.filter((c) => DEPARTMENTS[t].some(([v]) => v === c));
  u.notification = {
    notificationTypes: [...new Set(types)],
    localBanks: of("LB"),
    foreignBanks: of("FB"),
    chinaBanks: of("CB"),
  };
  addLog(u, "MODIFY_NOTIFY");
  return ok(null, "已存檔");
});

on("GET", "/auth/accounts/:id/logs", ({ params }) => {
  const u = findUser(params.id);
  return ok(
    u.logs.map((l) => ({
      id: l.id,
      logDate: l.logDate,
      modifyTypeName: codeDesc("MODIFY_TYPE", l.modifyType),
    }))
  );
});

on("GET", "/auth/statistic/:id/logs/:logId", ({ params }) => {
  const u = findUser(params.id);
  const log = u.logs.find((l) => l.id === params.logId);
  if (!log) throw new WarningError("查無帳號異動紀錄。");
  return ok({ info: toInfo(log.snapshot, true), notification: log.snapshot.notification });
});

const changePassword = (id: string, b: Body, checkCurrent: boolean) => {
  need(b.newSecret, "請輸入新密碼");
  need(b.confirmNewSecret, "請輸入確認新密碼");
  if (b.newSecret !== b.confirmNewSecret) throw new WarningError("新密碼與確認新密碼不一致");
  const u = findUser(id);
  if (checkCurrent && u.secret !== str(b.currentSecret)) {
    throw new WarningError("您輸入的現行密碼與登入密碼不一致，請重新輸入");
  }
  checkSecret(str(b.newSecret));
  u.secret = str(b.newSecret);
  return ok(null, "密碼已修改");
};
on("POST", "/auth/accounts/:id/change-password", ({ params, body }) =>
  changePassword(params.id, body, false)
);
on("POST", "/auth/accounts/:id/self/change-password", ({ params, body }) =>
  changePassword(params.id, body, true)
);

/* ---------------- 密碼原則 ---------------- */

const policyLogView = (l: (typeof db.policyLogs)[number]) => {
  const u = db.users.find((x) => x.id === l.userId);
  return {
    agencyCode: u?.agencyCode ?? "",
    agencyName: codeDesc("AGENCY", u?.agencyCode ?? ""),
    unitCode: u?.unitCode ?? "",
    unitName: codeDesc("UNIT", u?.unitCode ?? ""),
    lastModifiedUserLoginId: u?.loginId ?? "",
    lastModifiedUser: u?.name ?? "",
    lastModifiedAt: l.lastModifiedAt,
  };
};

on("GET", "/auth/password-policies/preload", () => {
  const last = db.policyLogs[db.policyLogs.length - 1];
  const v = policyLogView(last);
  return ok({ ...db.policy, lastModifiedUser: v.lastModifiedUser, lastModifiedAt: v.lastModifiedAt });
});

on("POST", "/auth/password-policies", ({ body }) => {
  const num = (k: string, label: string, min = 0) => {
    const n = Number(body[k]);
    if (!Number.isInteger(n) || n < min) throw new WarningError(`${label}格式不正確`);
    return n;
  };
  db.policy = {
    secretMinLength: num("secretMinLength", "密碼最小長度", 6),
    secretValidDays: num("secretValidDays", "密碼有效天數", 1),
    enableAlphanumeric: str(body.enableAlphanumeric) || "N",
    enableCaseSensitive: str(body.enableCaseSensitive) || "N",
    enableSpecialChar: str(body.enableSpecialChar) || "N",
    secretMinChangeDays: num("secretMinChangeDays", "密碼最短使用天數"),
    secretReuseLimit: num("secretReuseLimit", "密碼不可重複次數"),
    accountLockThreshold: num("accountLockThreshold", "登入錯誤鎖定次數", 1),
  };
  db.policyLogs.push({
    ...db.policy,
    id: nextId("P"),
    userId: currentUser().id,
    lastModifiedAt: stamp(new Date()),
  });
  return ok(null, "已存檔");
});

on("GET", "/auth/password-policies/logs", () =>
  ok(
    [...db.policyLogs]
      .reverse()
      .map((l, i) => ({ id: l.id, no: i + 1, ...policyLogView(l) }))
  )
);

on("GET", "/auth/password-policies/:id", ({ params }) => {
  const l = db.policyLogs.find((x) => x.id === params.id);
  if (!l) throw new WarningError("查無資料");
  const policy: Partial<typeof l> = { ...l };
  delete policy.id;
  delete policy.userId;
  return ok({ ...policy, ...policyLogView(l) });
});

/* ---------------- 權限群組 ---------------- */

/** 應用系統 → 選單 → 功能 權限樹，節點帶 Y / N / M(部分) 狀態 */
const permissionTree = (groupId: string) => {
  const granted = new Set(db.groups.find((g) => g.id === groupId)?.authorizationIds ?? []);
  type T = {
    id: string;
    name: string;
    parentId: string | null;
    depth: number;
    sortSeq: number;
    status: string | null;
    needRemove: boolean;
    children: T[];
  };
  const menus: T[] = MENUS.map((m, i) => ({
    id: m.pathUrl,
    name: m.name,
    parentId: null,
    depth: 1,
    sortSeq: i + 1,
    status: null,
    needRemove: false,
    children: m.menus.map((c, j) => ({
      id: c.pathUrl,
      name: c.name,
      parentId: m.pathUrl,
      depth: 2,
      sortSeq: j + 1,
      status: null,
      needRemove: false,
      children: FUNCTIONS.filter((f) => f.page === c.pathUrl).map((f, k) => ({
        id: f.id,
        name: f.name,
        parentId: c.pathUrl,
        depth: 3,
        sortSeq: k + 1,
        status: granted.has(f.id) ? "Y" : "N",
        needRemove: false,
        children: [],
      })),
    })),
  }));
  const app: T = {
    id: "DEMO",
    name: "FormHub 表單管理平台",
    parentId: null,
    depth: 0,
    sortSeq: 0,
    status: null,
    needRemove: false,
    children: menus,
  };
  const determine = (n: T) => {
    if (!n.children.length) return;
    n.children.forEach(determine);
    const s = new Set(n.children.map((c) => c.status));
    n.status = s.has("M") || (s.has("Y") && s.has("N")) ? "M" : s.has("Y") ? "Y" : "N";
  };
  determine(app);
  return [app];
};

on("GET", "/auth/groups/preload", () =>
  ok({ manageTypeOptions: codeOptions("MANAGE_TYPE"), groupTree: groupTree() })
);

on("PUT", "/auth/groups", ({ body }) => {
  need(body.parentId, "資料驗證失敗，父群組為必填欄位。");
  const g: Group = {
    id: nextId("G"),
    name: "新群組",
    parentId: str(body.parentId),
    depth: Number(body.depth ?? 1),
    sortSeq: Number(body.sortSeq ?? 1),
    manageType: "N",
    authorizationIds: [],
  };
  db.groups.push(g);
  return ok({ id: g.id }, "已存檔");
});

on("GET", "/auth/groups/:id", ({ params }) => {
  const g = db.groups.find((x) => x.id === params.id);
  if (!g) throw new WarningError("查無群組。");
  return ok({
    id: g.id,
    name: g.name,
    manageType: g.manageType,
    groupTrees: permissionTree(g.id),
    editable: true,
    authorizationIds: g.authorizationIds,
  });
});

on("POST", "/auth/groups/:id", ({ params, body }) => {
  need(body.name, "資料驗證失敗，群組名稱為必填欄位。");
  need(body.manageType, "資料驗證失敗，管理層級為必填欄位。");
  const g = db.groups.find((x) => x.id === params.id);
  if (!g) throw new WarningError("查無群組。");
  if (g.id === currentUser().groupCode) throw new WarningError("不得異動所屬群組");
  const valid = new Set(FUNCTIONS.map((f) => f.id));
  g.name = str(body.name);
  g.manageType = str(body.manageType);
  g.authorizationIds = (Array.isArray(body.authorizationIds) ? body.authorizationIds : [])
    .map(str)
    .filter((x) => valid.has(x));
  return ok(null, "已存檔");
});

on("DELETE", "/auth/groups/:id", ({ params }) => {
  const g = db.groups.find((x) => x.id === params.id);
  if (!g) throw new WarningError("查無群組。");
  if (!g.parentId) throw new WarningError("源頭群組不可以刪除");
  const ids: string[] = [];
  const collect = (id: string) => {
    ids.push(id);
    db.groups.filter((x) => x.parentId === id).forEach((x) => collect(x.id));
  };
  collect(g.id);
  for (const gid of ids) {
    const users = db.users.filter((u) => u.groupCode === gid);
    if (users.length) {
      const name = db.groups.find((x) => x.id === gid)?.name;
      throw new WarningError(
        `群組[${name}]下有帳號[${users.map((u) => u.loginId).join(",")}]，請先移除帳號後再刪除群組`
      );
    }
  }
  db.groups = db.groups.filter((x) => !ids.includes(x.id));
  return ok(null, "刪除成功");
});

/* ---------------- 公布欄 ---------------- */

const findAnn = (id: string) => {
  const a = db.announcements.find((x) => x.id === id);
  if (!a) throw new WarningError("查無公告");
  return a;
};

const saveAnn = (a: Announcement, b: Body) => {
  need(b.title, "資料驗證失敗，標題為必填欄位。");
  need(b.content, "資料驗證失敗，內容為必填欄位。");
  need(b.target, "資料驗證失敗，公告對象為必填欄位。");
  need(b.status, "資料驗證失敗，狀態為必填欄位。");
  need(b.startDate, "資料驗證失敗，上架日期為必填欄位。");
  const start = str(b.startDate).slice(0, 10);
  const end = blank(b.endDate) ? "" : str(b.endDate).slice(0, 10);
  if (end && start > end) throw new WarningError("上架日期不得大於下架日期");
  const ids = Array.isArray(b.attachmentIds) ? b.attachmentIds.map(str) : [];
  Object.assign(a, {
    title: str(b.title),
    content: str(b.content),
    target: str(b.target),
    status: str(b.status),
    type: str(b.type) || a.type,
    startDate: start,
    endDate: end,
    reportIds: Array.isArray(b.reportIds) ? b.reportIds.map(str) : [],
    attachments: [...a.attachments, ...pendingAttachments.filter((x) => ids.includes(x.id))].filter(
      (x) => ids.includes(x.id)
    ),
    lastModifiedUser: currentUser().name,
    lastModifiedAt: stamp(new Date()),
  });
};

const pendingAttachments: Announcement["attachments"] = [];

on("GET", "/common/announcements/preload", () =>
  ok({
    publishTargetOptions: codeOptions("PUBLISH_TARGET"),
    newsStatusOptions: codeOptions("NEWS_STATUS"),
    newsTypeOptions: codeOptions("NEWS_TYPE"),
    reportOptions: formOptions,
  })
);

on("GET", "/common/announcements", ({ query }) => {
  const list = db.announcements
    .filter((a) => like(a.title, query.title))
    .filter((a) => blank(query.target) || a.target === query.target)
    .filter((a) => blank(query.startDate) || a.startDate >= str(query.startDate).slice(0, 10))
    .filter((a) => blank(query.endDate) || (a.endDate !== "" && a.endDate <= str(query.endDate).slice(0, 10)))
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
    .map((a) => ({
      id: a.id,
      title: a.title,
      targetName: codeDesc("PUBLISH_TARGET", a.target),
      typeName: codeDesc("NEWS_TYPE", a.type),
      statusName: codeDesc("NEWS_STATUS", a.status),
      startDate: a.startDate.replace(/-/g, "/"),
      endDate: a.endDate.replace(/-/g, "/"),
      lastModifiedUser: a.lastModifiedUser,
      lastModifiedAt: a.lastModifiedAt,
    }));
  return ok(toPage(list, query));
});

on("PUT", "/common/announcements", ({ body }) => {
  const a: Announcement = {
    id: nextId("A"),
    title: "",
    content: "",
    target: "",
    status: "",
    type: "NORMAL",
    startDate: "",
    endDate: "",
    attachments: [],
    reportIds: [],
    lastModifiedUser: "",
    lastModifiedAt: "",
  };
  saveAnn(a, body);
  db.announcements.push(a);
  return ok({ id: a.id }, "已存檔");
});

on("POST", "/common/announcements/attachments", ({ body }) => {
  const file = body.file as File | undefined;
  const name = file?.name ?? "附件";
  const att = {
    id: nextId("ATT"),
    name,
    type: name.includes(".") ? name.split(".").pop() ?? "" : "",
    size: file?.size ?? 0,
  };
  pendingAttachments.push(att);
  return ok(att, "上傳成功（Demo 站不會實際儲存檔案）");
});

on("GET", "/common/announcements/attachments/:attId", () =>
  fail("400", "Demo 站不提供附件下載")
);

on("DELETE", "/common/announcements", ({ body }) => {
  const ids = Array.isArray(body.ids) ? body.ids.map(str) : [];
  if (!ids.length) throw new WarningError("請選擇要刪除的公告");
  db.announcements = db.announcements.filter((a) => !ids.includes(a.id));
  return ok(null, "刪除成功");
});

on("GET", "/common/announcements/:id", ({ params }) => {
  const a = findAnn(params.id);
  return ok({
    title: a.title,
    content: a.content,
    target: a.target,
    status: a.status,
    type: a.type,
    startDate: a.startDate,
    endDate: a.endDate,
    attachment: a.attachments,
    reports: a.reportIds.map((id) => ({
      id,
      name: formOptions.find((f) => f.value === id)?.label ?? id,
    })),
  });
});

on("POST", "/common/announcements/:id", ({ params, body }) => {
  saveAnn(findAnn(params.id), body);
  return ok(null, "已存檔");
});

/* ---------------- 代碼維護 ---------------- */

on("GET", "/common/codes/preload", () => {
  const seen = new Map<string, string>();
  db.codes.forEach((c) => {
    if (!seen.has(c.codeType)) seen.set(c.codeType, c.codeTypeName);
  });
  return ok({
    codeTypeOptions: [...seen].map(([value, label]) => ({ value, label })),
  });
});

on("GET", "/common/codes", ({ query }) => {
  const list = db.codes
    .filter((c) => blank(query.codeType) || c.codeType === query.codeType)
    .filter((c) => like(c.codeDesc, query.codeTypeName))
    .map((c) => ({
      codeType: c.codeType,
      code: c.code,
      codeTypeName: c.codeTypeName,
      codeDesc: c.codeDesc,
    }));
  return ok(toPage(list, query));
});

on("GET", "/common/codes/:codeType/:code", ({ params }) => {
  const c = db.codes.find((x) => x.codeType === params.codeType && x.code === params.code);
  if (!c) throw new WarningError("查無代碼檔資料");
  return ok(c);
});

on("POST", "/common/codes/:codeType/:code", ({ params, body }) => {
  need(body.newCodeType, "資料驗證失敗，代碼種類為必填欄位。");
  need(body.codeDesc, "資料驗證失敗，代碼名稱為必填欄位。");
  const c = db.codes.find((x) => x.codeType === params.codeType && x.code === params.code);
  if (!c) throw new WarningError("查無代碼檔資料");
  const newType = str(body.newCodeType);
  if (newType !== c.codeType && db.codes.some((x) => x.codeType === newType && x.code === c.code)) {
    throw new WarningError("新的代碼種類下已有相同代碼");
  }
  c.codeTypeName = db.codes.find((x) => x.codeType === newType)?.codeTypeName ?? c.codeTypeName;
  c.codeType = newType;
  c.codeDesc = str(body.codeDesc);
  c.seqno = blank(body.seqno) ? c.seqno : str(body.seqno);
  c.lastModifiedUser = currentUser().name;
  c.lastModifiedAt = stamp(new Date());
  return ok(null, "已存檔");
});

/* ---------------- 假日檔 ---------------- */

on("GET", "/common/calendars/preload", () => ok({ dayTypeOptions: codeOptions("DAY_TYPE") }));

on("GET", "/common/calendars/list", ({ query }) => {
  const date = str(query.date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new WarningError("資料驗證失敗，日期格式必須為 yyyy-MM-dd。");
  }
  const [y, m] = date.split("-").map(Number);
  const start = new Date(y, m - 2, 1);
  const end = new Date(y, m + 1, 0);
  const inRange = db.calendars.filter((c) => c.date >= ymd(start) && c.date <= ymd(end));
  const holidays = inRange.filter((c) => c.dayType !== "MAKE_UP_DAY");
  const skip = new Set(inRange.map((c) => c.date));
  const weekend = [];
  for (const t = new Date(start); t <= end; t.setDate(t.getDate() + 1)) {
    if ((t.getDay() === 0 || t.getDay() === 6) && !skip.has(ymd(t))) {
      weekend.push({ date: ymd(t), dayType: "HOLIDAY", dayTypeName: "例假日", memo: null });
    }
  }
  return ok([
    ...holidays.map((c) => ({
      date: c.date,
      dayType: c.dayType,
      dayTypeName: codeDesc("DAY_TYPE", c.dayType),
      memo: c.memo,
    })),
    ...weekend,
  ]);
});

on("GET", "/common/calendars", ({ query }) => {
  need(query.year, "資料驗證失敗，年度為必填欄位。");
  let year = Number(query.year);
  if (year < 1000) year += 1911;
  const month = blank(query.month) ? "" : String(Number(query.month)).padStart(2, "0");
  const prefix = month ? `${year}-${month}` : `${year}-`;
  const types = str(query.dayTypes).split(",").filter(Boolean);
  const list = db.calendars
    .filter((c) => c.date.startsWith(prefix))
    .filter((c) => !types.length || types.includes(c.dayType))
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((c) => ({
      date: c.date,
      dayTypeName: codeDesc("DAY_TYPE", c.dayType),
      memo: c.memo,
      lastModifiedUser: c.lastModifiedUser,
      lastModifiedAt: c.lastModifiedAt,
    }));
  return ok(toPage(list, query));
});

on("POST", "/common/calendars", ({ body }) => {
  need(body.date, "資料驗證失敗，日期為必填欄位。");
  need(body.dayType, "資料驗證失敗，日期類別為必填欄位。");
  const date = str(body.date).slice(0, 10);
  const existing = db.calendars.find((c) => c.date === date);
  const row = {
    date,
    dayType: str(body.dayType),
    memo: str(body.memo),
    lastModifiedUser: currentUser().name,
    lastModifiedAt: stamp(new Date()),
  };
  if (existing) Object.assign(existing, row);
  else db.calendars.push(row);
  return ok(null, "已存檔");
});

on("GET", "/common/calendars/:date", ({ params }) => {
  const c = db.calendars.find((x) => x.date === params.date);
  return ok({ date: params.date, dayType: c?.dayType ?? null, memo: c?.memo ?? null });
});

on("DELETE", "/common/calendars/:date", ({ params }) => {
  db.calendars = db.calendars.filter((c) => c.date !== params.date);
  return ok(null, "刪除成功");
});

/* ---------------- 使用紀錄 ---------------- */

const logView = (l: (typeof db.operationLogs)[number]) => {
  const u = db.users.find((x) => x.loginId === l.loginId);
  return {
    id: l.id,
    agencyName: codeDesc("AGENCY", l.agencyCode),
    unitName: codeDesc("UNIT", l.unitCode),
    loginId: l.loginId,
    loginUserName: u?.name ?? "",
    functionName: PAGES.find((f) => f.id === l.functionCode)?.name ?? "",
    authorizationName: l.authorizationName,
    sourceIp: l.sourceIp,
    happenAt: l.happenAt,
  };
};

const filterLogs = (q: Query) => {
  const s = str(q.startDate).slice(0, 10);
  const e = str(q.endDate).slice(0, 10);
  if (s && e && s > e) throw new WarningError("起日不能大於迄日");
  return db.operationLogs
    .filter((l) => blank(q.agencyCode) || l.agencyCode === q.agencyCode)
    .filter((l) => blank(q.unitCode) || l.unitCode === q.unitCode)
    .filter((l) => blank(q.functionCode) || l.functionCode === q.functionCode)
    .filter((l) => !s || l.happenDate >= s)
    .filter((l) => !e || l.happenDate <= e);
};

on("GET", "/common/operation-logs/preload", () =>
  ok({
    agencyOptions: codeOptions("AGENCY"),
    unitOptions: codeOptions("UNIT"),
    functionOptions: codeOptions("FUNCTION"),
  })
);

on("GET", "/common/operation-logs/export", ({ query }) => {
  const rows = filterLogs(query).map(logView);
  const header = ["公司", "部門", "帳號", "使用者姓名", "功能", "操作", "來源 IP", "發生時間"];
  const csv = [header, ...rows.map((r) => [r.agencyName, r.unitName, r.loginId, r.loginUserName, r.functionName, r.authorizationName, r.sourceIp, r.happenAt])]
    .map((r) => r.join(","))
    .join("\n");
  return new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
});

on("GET", "/common/operation-logs", ({ query }) => ok(toPage(filterLogs(query).map(logView), query)));

on("GET", "/common/operation-logs/:id", ({ params }) => {
  const l = db.operationLogs.find((x) => x.id === params.id);
  if (!l) throw new WarningError("查無使用者紀錄");
  return ok({ ...logView(l), response: l.response });
});

/* ---------------- 統一錯誤處理 ---------------- */

export const handle = (method: string, path: string, req: Omit<MockRequest, "params">) => {
  const m = match(method, path);
  if (!m) {
    console.warn(`[mock] 未定義的 API：${method} ${path}`);
    return { status: 200, data: fail("501", "Demo 站未提供此功能") };
  }
  try {
    const data = m.handler({ ...req, params: m.params });
    if (method !== "GET") persist();
    return { status: 200, data };
  } catch (e) {
    if (e instanceof UnauthorizedError) {
      return { status: 401, data: fail("500", "登入逾時，請重新登入") };
    }
    if (e instanceof WarningError) {
      return { status: 200, data: fail("400", e.message) };
    }
    console.error(e);
    return { status: 200, data: fail("500", "系統發生錯誤") };
  }
};

// 讓日期計算在 seed 之外也能使用
export { daysFromNow };
