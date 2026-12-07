/**
 * Demo 用的虛構資料庫（全部資料皆為虛構，與任何真實組織無關）
 * 資料存在記憶體，異動後寫入 sessionStorage，重新整理頁面仍會保留；
 * 關閉分頁或按「重置 Demo 資料」即回到初始狀態。
 */
import { daysFromNow, stamp, ymd } from "./utils";

export interface Code {
  codeType: string;
  codeTypeName: string;
  code: string;
  codeDesc: string;
  seqno: string;
  codeSubType: string;
  cancelMk: string;
  remark: string;
  createdAt: string;
  createdUser: string;
  lastModifiedAt: string;
  lastModifiedUser: string;
}

export interface Group {
  id: string;
  name: string;
  parentId: string | null;
  depth: number;
  sortSeq: number;
  manageType: string;
  authorizationIds: string[];
}

export interface UserLog {
  id: string;
  logDate: string;
  modifyType: string;
  snapshot: Omit<User, "logs">;
}

export interface User {
  id: string;
  loginId: string;
  secret: string;
  name: string;
  status: string;
  lockedUntil: number;
  groupCode: string;
  agencyCode: string;
  unitCode: string;
  email: string;
  phone: string;
  jobTitle: string;
  notify: string;
  notification: {
    notificationTypes: string[];
    localBanks: string[];
    foreignBanks: string[];
    chinaBanks: string[];
  };
  logs: UserLog[];
}

export interface Policy {
  secretMinLength: number;
  secretValidDays: number;
  enableAlphanumeric: string;
  enableCaseSensitive: string;
  enableSpecialChar: string;
  secretMinChangeDays: number;
  secretReuseLimit: number;
  accountLockThreshold: number;
}

export interface PolicyLog extends Policy {
  id: string;
  userId: string;
  lastModifiedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  target: string;
  status: string;
  type: string;
  startDate: string;
  endDate: string;
  attachments: { id: string; name: string; type: string; size: number }[];
  reportIds: string[];
  lastModifiedUser: string;
  lastModifiedAt: string;
}

export interface Calendar {
  date: string;
  dayType: string;
  memo: string;
  lastModifiedUser: string;
  lastModifiedAt: string;
}

export interface OperationLog {
  id: string;
  agencyCode: string;
  unitCode: string;
  loginId: string;
  functionCode: string;
  authorizationName: string;
  sourceIp: string;
  happenAt: string;
  happenDate: string;
  response: string;
}

export interface PendingReview {
  id: string;
  bankTypeName: string;
  bankCode: string;
  bankName: string;
  reportId: string;
  reportYear: number;
  reportMonth: number;
  declDate: string;
  applyDate: string;
  user: string;
  reasons: string[];
  memo: string;
  points: number;
}

export interface MenuNode {
  pathUrl: string;
  name: string;
  icon?: string;
  menus: MenuNode[];
}

export interface Db {
  codes: Code[];
  groups: Group[];
  users: User[];
  policy: Policy;
  policyLogs: PolicyLog[];
  announcements: Announcement[];
  calendars: Calendar[];
  operationLogs: OperationLog[];
  pendingReviews: PendingReview[];
}

/** 側邊選單：登入後由 /auth/login-info 回傳 */
export const MENUS: MenuNode[] = [
  {
    pathUrl: "/account",
    name: "帳號權限控管",
    icon: "icon-user",
    menus: [
      { pathUrl: "/account/maintain", name: "使用者帳號維護", menus: [] },
      { pathUrl: "/account/roleSetting", name: "使用者帳號密碼原則設定", menus: [] },
      { pathUrl: "/account/groupSetting", name: "權限功能群組設定", menus: [] },
    ],
  },
  {
    pathUrl: "/system",
    name: "系統管理",
    icon: "icon-gear-complex",
    menus: [
      { pathUrl: "/system/announcement", name: "公布欄管理作業", menus: [] },
      { pathUrl: "/system/operatorLog", name: "系統使用者使用記錄查詢", menus: [] },
      { pathUrl: "/system/calendarMaintain", name: "假日檔維護", menus: [] },
      { pathUrl: "/system/codeMaintain", name: "代碼維護作業", menus: [] },
    ],
  },
  {
    pathUrl: "/showcase",
    name: "作品集說明",
    icon: "icon-box",
    menus: [
      { pathUrl: "/showcase/components", name: "共用元件展示", menus: [] },
      { pathUrl: "/showcase/about", name: "關於這個專案", menus: [] },
    ],
  },
];

/** 功能頁面（id = 選單路徑），用於使用紀錄 */
export const PAGES = MENUS.flatMap((m) =>
  m.menus.map((c) => ({ id: c.pathUrl, name: c.name, parent: m.pathUrl }))
);

/** 權限樹最底層的操作權限：每個頁面分「查詢」與「維護」 */
export const FUNCTIONS = PAGES.flatMap((p) =>
  p.parent === "/showcase"
    ? [{ id: `${p.id}:view`, name: "瀏覽", page: p.id }]
    : [
        { id: `${p.id}:view`, name: "查詢", page: p.id },
        { id: `${p.id}:edit`, name: "新增／修改／刪除", page: p.id },
      ]
);

const grant = (...pages: string[]) =>
  FUNCTIONS.filter((f) => pages.some((p) => f.page.startsWith(p))).map((f) => f.id);

const ADMIN = "系統管理員";

const codeRow = (
  codeType: string,
  codeTypeName: string,
  list: [string, string, string?][]
): Code[] =>
  list.map(([code, codeDesc, codeSubType], i) => ({
    codeType,
    codeTypeName,
    code,
    codeDesc,
    seqno: String(i + 1),
    codeSubType: codeSubType ?? "",
    cancelMk: "N",
    remark: "",
    createdAt: stamp(daysFromNow(-120)),
    createdUser: ADMIN,
    lastModifiedAt: stamp(daysFromNow(-30 + i)),
    lastModifiedUser: ADMIN,
  }));

/** 通知設定用的部門清單（三類） */
export const DEPARTMENTS = {
  LB: [
    ["D101", "資訊部"],
    ["D102", "財務部"],
    ["D103", "人力資源部"],
    ["D104", "業務部"],
    ["D105", "法務部"],
    ["D106", "採購部"],
    ["D107", "客服中心"],
    ["D108", "行銷部"],
  ],
  FB: [
    ["B201", "台中分公司營運部"],
    ["B202", "台中分公司業務部"],
    ["B203", "高雄分公司營運部"],
    ["B204", "高雄分公司業務部"],
  ],
  CB: [
    ["S301", "新加坡子公司"],
    ["S302", "東京子公司"],
  ],
} as const;

const FORMS = [
  ["F-101", "採購申請單"],
  ["F-102", "出差申請單"],
  ["F-103", "費用報銷單"],
  ["F-104", "請假單"],
  ["F-105", "設備借用單"],
  ["F-106", "合約審閱單"],
];

const NAMES = [
  "王小明", "陳怡君", "林志豪", "黃雅婷", "張家豪", "李佳穎", "吳承恩", "劉品妤",
  "蔡宗翰", "楊雅雯", "許文彥", "鄭心怡", "謝承佑", "洪詩涵", "郭俊宏", "曾子芸",
  "邱柏翰", "廖婉婷", "賴冠廷", "周欣妤", "徐浩然", "葉怡萱",
];
const TITLES = ["專員", "資深專員", "工程師", "主任", "經理", "副理"];
const UNITS = ["HQ01", "HQ02", "HQ03", "HQ04", "HQ05", "TC01", "TC02"];

function seed(): Db {
  const codes: Code[] = [
    ...codeRow("AGENCY", "公司別", [
      ["HQ", "FormHub 總公司"],
      ["TC", "FormHub 台中分公司"],
    ]),
    ...codeRow("UNIT", "部門別", [
      ["HQ01", "資訊部"],
      ["HQ02", "財務部"],
      ["HQ03", "人力資源部"],
      ["HQ04", "業務部"],
      ["HQ05", "法務部"],
      ["TC01", "營運部"],
      ["TC02", "業務部"],
    ]),
    ...codeRow("USER_STATUS", "帳號狀態", [
      ["Y", "啟用"],
      ["N", "停用"],
      ["L", "已鎖定"],
    ]),
    ...codeRow("NOTIFICATION", "通知類別", [
      ["PASS", "表單通過通知"],
      ["FAIL", "表單未通過通知"],
      ["REJECT", "表單退回通知"],
    ]),
    ...codeRow("MODIFY_TYPE", "異動類別", [
      ["ADD", "新增帳號"],
      ["MODIFY", "異動帳號"],
      ["UNLOCK", "解除鎖定"],
      ["MODIFY_NOTIFY", "異動通知設定"],
    ]),
    ...codeRow("MANAGE_TYPE", "管理層級", [
      ["N", "一般"],
      ["A", "部門管理"],
    ]),
    ...codeRow("DAY_TYPE", "日期類別", [
      ["HOLIDAY", "國定假日"],
      ["EXTRA_HOLIDAY", "公司特休"],
      ["MAKE_UP_DAY", "補班日"],
    ]),
    ...codeRow("PUBLISH_TARGET", "公告對象", [
      ["ALL", "全體同仁"],
      ["HQ", "總公司"],
      ["TC", "台中分公司"],
    ]),
    ...codeRow("NEWS_STATUS", "公告狀態", [
      ["Y", "上架"],
      ["N", "下架"],
    ]),
    ...codeRow("NEWS_TYPE", "置頂設定", [
      ["TOP", "置頂"],
      ["NORMAL", "一般"],
    ]),
    ...codeRow(
      "FUNCTION",
      "系統功能",
      PAGES.map((f) => [f.id, f.name] as [string, string])
    ),
    ...codeRow(
      "FORM",
      "表單類別",
      FORMS.map(([c, n]) => [c, n] as [string, string])
    ),
  ];

  const groups: Group[] = [
    { id: "G0", name: "系統管理群組", parentId: null, depth: 0, sortSeq: 1, manageType: "A", authorizationIds: FUNCTIONS.map((f) => f.id) },
    { id: "G1", name: "表單審核群組", parentId: "G0", depth: 1, sortSeq: 1, manageType: "A", authorizationIds: grant("/account/maintain", "/account/roleSetting", "/system", "/showcase") },
    { id: "G2", name: "一般使用者群組", parentId: "G0", depth: 1, sortSeq: 2, manageType: "N", authorizationIds: ["/system/announcement:view", ...grant("/showcase")] },
    { id: "G3", name: "稽核群組", parentId: "G0", depth: 1, sortSeq: 3, manageType: "N", authorizationIds: ["/system/operatorLog:view", "/account/maintain:view", ...grant("/showcase")] },
    { id: "G4", name: "台中分公司審核", parentId: "G1", depth: 2, sortSeq: 1, manageType: "N", authorizationIds: [...grant("/system/announcement", "/showcase")] },
  ];

  const baseUser = (i: number, loginId: string, name: string, group: string): User => {
    const unit = UNITS[i % UNITS.length];
    return {
      id: `U${String(i + 1).padStart(3, "0")}`,
      loginId,
      secret: "Demo@1234",
      name,
      status: i % 9 === 8 ? "N" : "Y",
      lockedUntil: i === 5 ? Date.now() + 12 * 60_000 : 0,
      groupCode: group,
      agencyCode: unit.slice(0, 2),
      unitCode: unit,
      email: `${loginId}@formhub.test`,
      phone: `02-2${String(5550000 + i * 137).slice(0, 3)}-${String(1000 + i * 53).slice(-4)}`,
      jobTitle: TITLES[i % TITLES.length],
      notify: i % 2 === 0 ? "Y" : "N",
      notification: {
        notificationTypes: i % 3 === 0 ? ["PASS", "REJECT"] : ["REJECT"],
        localBanks: ["D101", "D104"].slice(0, (i % 2) + 1),
        foreignBanks: i % 4 === 0 ? ["B201"] : [],
        chinaBanks: [],
      },
      logs: [],
    };
  };

  const users: User[] = [
    baseUser(0, "demo", "示範管理員", "G0"),
    ...NAMES.map((n, i) =>
      baseUser(i + 1, `user${String(i + 1).padStart(2, "0")}`, n, ["G1", "G2", "G3", "G4"][i % 4])
    ),
  ];
  users.forEach((u, i) => {
    const snap: Partial<User> = { ...u };
    delete snap.logs;
    u.logs = [
      { id: `L${u.id}-1`, logDate: stamp(daysFromNow(-90 + i)), modifyType: "ADD", snapshot: { ...snap } as Omit<User, "logs"> },
      ...(i % 3 === 0
        ? [{ id: `L${u.id}-2`, logDate: stamp(daysFromNow(-20 + i)), modifyType: "MODIFY", snapshot: { ...snap } as Omit<User, "logs"> }]
        : []),
    ];
  });

  const policy: Policy = {
    secretMinLength: 8,
    secretValidDays: 90,
    enableAlphanumeric: "Y",
    enableCaseSensitive: "Y",
    enableSpecialChar: "Y",
    secretMinChangeDays: 1,
    secretReuseLimit: 3,
    accountLockThreshold: 5,
  };
  const policyLogs: PolicyLog[] = [
    { ...policy, secretMinLength: 6, enableSpecialChar: "N", id: "P1", userId: "U001", lastModifiedAt: stamp(daysFromNow(-200)) },
    { ...policy, accountLockThreshold: 3, id: "P2", userId: "U002", lastModifiedAt: stamp(daysFromNow(-80)) },
    { ...policy, id: "P3", userId: "U001", lastModifiedAt: stamp(daysFromNow(-15)) },
  ];

  const ann = (
    id: string,
    title: string,
    content: string,
    type: string,
    start: number,
    end: number | null,
    target = "ALL",
    status = "Y"
  ): Announcement => ({
    id,
    title,
    content,
    target,
    status,
    type,
    startDate: ymd(daysFromNow(start)),
    endDate: end === null ? "" : ymd(daysFromNow(end)),
    attachments: [],
    reportIds: [],
    lastModifiedUser: ADMIN,
    lastModifiedAt: stamp(daysFromNow(start)),
  });
  const announcements: Announcement[] = [
    ann("A01", "【系統】本週六 22:00–24:00 例行維護", "維護期間系統將暫停服務，請提前送出表單。", "TOP", -1, 6),
    ann("A02", "費用報銷單新增「專案代碼」欄位", "自下月起，費用報銷單需填寫專案代碼，未填寫者將退回補正。", "NORMAL", -3, 30),
    ann("A03", "出差申請流程調整說明", "國外出差申請改為兩階段審核：部門主管 → 財務部。", "NORMAL", -8, 20),
    ann("A04", "年度資訊安全教育訓練開放報名", "請全體同仁於月底前完成線上課程。", "NORMAL", -10, 15),
    ann("A05", "台中分公司表單審核窗口異動", "台中分公司表單改由營運部統一審核。", "NORMAL", -12, 45, "TC"),
    ann("A06", "密碼原則調整：最少 8 碼並需含特殊字元", "下次變更密碼時將套用新規則。", "NORMAL", -40, -5),
    ann("A07", "第三季表單使用統計報告", "第三季共處理 1,284 份表單，平均審核時間 1.6 天。", "NORMAL", -60, -20),
    ann("A08", "系統升級完成通知", "表單管理平台已升級，新增批次匯出功能。", "NORMAL", -75, -40),
  ];
  announcements[1].reportIds = ["F-103"];
  announcements[2].reportIds = ["F-102"];

  const year = new Date().getFullYear();
  const calendars: Calendar[] = (
    [
      [`${year}-01-01`, "HOLIDAY", "元旦"],
      [`${year}-02-28`, "HOLIDAY", "和平紀念日"],
      [`${year}-04-04`, "HOLIDAY", "兒童節"],
      [`${year}-04-05`, "HOLIDAY", "清明節"],
      [`${year}-05-01`, "HOLIDAY", "勞動節"],
      [`${year}-06-19`, "EXTRA_HOLIDAY", "公司創立紀念日"],
      [`${year}-09-28`, "HOLIDAY", "教師節"],
      [`${year}-10-10`, "HOLIDAY", "國慶日"],
      [`${year}-10-25`, "HOLIDAY", "臺灣光復節"],
      [`${year}-12-25`, "HOLIDAY", "行憲紀念日"],
      [`${year}-12-31`, "EXTRA_HOLIDAY", "年終盤點"],
      [`${year}-02-08`, "MAKE_UP_DAY", "補班"],
    ] as [string, string, string][]
  ).map(([date, dayType, memo]) => ({
    date,
    dayType,
    memo,
    lastModifiedUser: ADMIN,
    lastModifiedAt: stamp(daysFromNow(-100)),
  }));

  const ACTIONS = ["查詢", "新增", "修改", "刪除", "匯出"];
  const operationLogs: OperationLog[] = Array.from({ length: 64 }, (_, i) => {
    const u = users[i % users.length];
    const f = PAGES[(i * 5) % PAGES.length];
    const d = daysFromNow(-Math.floor(i / 3), 8 + (i % 10));
    const action = ACTIONS[i % ACTIONS.length];
    return {
      id: `OL${String(i + 1).padStart(4, "0")}`,
      agencyCode: u.agencyCode,
      unitCode: u.unitCode,
      loginId: u.loginId,
      functionCode: f.id,
      authorizationName: action,
      sourceIp: `10.0.${(i % 4) + 1}.${20 + ((i * 7) % 200)}`,
      happenAt: stamp(d),
      happenDate: ymd(d),
      response: JSON.stringify(
        { method: action === "查詢" ? "GET" : "POST", path: f.id, result: "200 OK" },
        null,
        2
      ),
    };
  });

  const now = new Date();
  const pendingReviews: PendingReview[] = [
    ["總公司部門", "D102", "財務部", "F-103", "金額與發票不符(1點)", 1],
    ["總公司部門", "D104", "業務部", "F-102", "缺少行程表(1點)", 1],
    ["分公司部門", "B201", "台中分公司營運部", "F-101", "未附報價單(2點)", 2],
    ["總公司部門", "D106", "採購部", "F-106", "合約版本錯誤(1點)", 1],
    ["海外子公司部門", "S301", "新加坡子公司", "F-103", "幣別填寫錯誤(1點)", 1],
  ].map(([typeName, code, name, form, reason, points], i) => ({
    id: `R${i + 1}`,
    bankTypeName: String(typeName),
    bankCode: String(code),
    bankName: String(name),
    reportId: String(form),
    reportYear: now.getFullYear(),
    reportMonth: now.getMonth() + 1,
    declDate: ymd(daysFromNow(-2 - i)),
    applyDate: ymd(daysFromNow(-1 - i)),
    user: NAMES[i * 3],
    reasons: [String(reason)],
    memo: "",
    points: Number(points),
  }));

  return {
    codes,
    groups,
    users,
    policy,
    policyLogs,
    announcements,
    calendars,
    operationLogs,
    pendingReviews,
  };
}

const KEY = "formhub-demo-db";
const SESSION_KEY = "formhub-demo-session";

const load = (): Db => {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Db;
  } catch {
    /* sessionStorage 不可用時改用記憶體 */
  }
  return seed();
};

export const db: Db = load();

export const persist = () => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(db));
  } catch {
    /* 忽略 */
  }
};

export const resetDb = () => {
  Object.assign(db, seed());
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* 忽略 */
  }
};

/** 登入狀態 */
export const session = {
  get: (): string | null => {
    try {
      return sessionStorage.getItem(SESSION_KEY);
    } catch {
      return null;
    }
  },
  set: (userId: string | null) => {
    try {
      if (userId) sessionStorage.setItem(SESSION_KEY, userId);
      else sessionStorage.removeItem(SESSION_KEY);
    } catch {
      /* 忽略 */
    }
  },
};

/** 部門與表單名稱 */
export const formOptions = FORMS.map(([value, label]) => ({ value, label }));
