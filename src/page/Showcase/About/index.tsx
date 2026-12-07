import { useEffect, useState } from "react";
import PageTitle from "components/PageTitle";
import Title from "components/Title";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import ConfirmDialog from "components/Dialog/ConfirmDialog";
import { resetDb } from "mock/db";
import { USE_MOCK } from "config";
import { useAppDispatch } from "store/hooks";
import { setCurrentMenu } from "store/features/currentMenuSlice";

/** 作品集連結：上線前改成自己的網址 */
const LINKS = {
  github: "https://github.com/your-account/formhub-admin-demo",
};

const stats = [
  { num: "8", label: "個功能頁面（查詢／維護／歷程）" },
  { num: "23", label: "個共用元件" },
  { num: "200+", label: "個 TypeScript 檔案" },
  { num: "0", label: "台伺服器：純前端即可運作" },
];

const layers = [
  { name: "頁面 Page", path: "src/page", desc: "每頁拆成 QuerySection / ResultSection / TabsSection" },
  { name: "共用元件", path: "src/components", desc: "表單、表格、對話框、日期、樹狀勾選" },
  { name: "狀態管理", path: "src/store", desc: "Redux Toolkit：登入者、選單、Loading、訊息" },
  { name: "API 層", path: "src/api", desc: "Axios 實例 + 攔截器，依模組分檔並定義型別" },
  { name: "Mock 後端", path: "src/mock", desc: "Axios adapter，在瀏覽器內回應同格式 API" },
];

const features = [
  {
    icon: "icon-layers",
    title: "一致的頁面骨架",
    items: [
      "查詢頁 = 查詢條件 GridForm + 結果 Table，維護頁 = Tabs 分頁",
      "新功能照同一套結構開發，接手的人看一頁就懂全部",
      "麵包屑與側邊選單由登入後的權限選單自動產生",
    ],
  },
  {
    icon: "icon-file-lines",
    title: "表單與驗證",
    items: [
      "所有輸入元件都包裝 react-hook-form Controller",
      "必填、格式、長度驗證集中在 consts 的 FormVerify",
      "後端回傳的業務錯誤統一用 MsgDialog 顯示",
    ],
  },
  {
    icon: "icon-key",
    title: "權限與帳號",
    items: [
      "群組樹 → 選單 → 功能的三層權限，支援部分勾選 (indeterminate)",
      "帳號維護含解鎖、預設密碼產生、通知設定與異動歷程比對",
      "密碼原則可設定長度、英數混合、大小寫、特殊字元",
    ],
  },
  {
    icon: "icon-gear-complex",
    title: "工程化細節",
    items: [
      "Axios 攔截器統一處理 Loading 計數與逾時導回登入頁",
      "路由 lazy loading，依模組切分 bundle",
      "Vite + TypeScript + ESLint，可一鍵部署到 GitHub Pages",
    ],
  },
];

const About = () => {
  const dispatch = useAppDispatch();
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    dispatch(setCurrentMenu("showcase"));
  }, []);

  return (
    <div className="container-fluid showcase">
      <ConfirmDialog
        show={confirm}
        text="要把 Demo 資料還原成初始狀態嗎？你剛剛新增或修改的資料都會清除。"
        onClose={() => setConfirm(false)}
        onSubmit={() => {
          resetDb();
          window.location.reload();
        }}
      />
      <PageTitle title="關於這個專案" />

      <div className="lead-card">
        <h3>FormHub 表單管理平台（作品集 Demo）</h3>
        <p>
          這個專案改編自我在前公司參與開發的企業內部管理平台。為了能公開展示，我保留了
          <strong>前端架構、共用元件與頁面設計模式</strong>，把業務內容、品牌、樣式與所有資料都改為虛構，
          並寫了一個在瀏覽器內運作的 mock 後端，讓整個系統不需要任何伺服器就能操作。
        </p>
      </div>

      <div className="stat-grid mt-3">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="num">{s.num}</div>
            <div className="label">{s.label}</div>
          </div>
        ))}
      </div>

      <Title icon="icon-sitemap1" text="架構分層" />
      <div className="arch">
        {layers.map((l, i) => (
          <div className="d-flex" key={l.name} style={{ flex: "1 1 170px" }}>
            <div className="layer">
              <div className="name">{l.name}</div>
              <span className="path">{l.path}</span>
              <div className="desc">{l.desc}</div>
            </div>
            {i < layers.length - 1 && (
              <div className="arrow ps-1">
                <i className="icon-angle-right"></i>
              </div>
            )}
          </div>
        ))}
      </div>

      <Title icon="icon-check" text="設計重點" />
      <div className="feature-grid cols-2">
        {features.map((f) => (
          <div className="feature" key={f.title}>
            <h5>
              <i className={f.icon}></i>
              {f.title}
            </h5>
            <ul>
              {f.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Title icon="icon-code" text="技術組合" />
      <div className="rim">
        {[
          "React 18",
          "TypeScript",
          "Vite",
          "Redux Toolkit",
          "React Router 7",
          "React Hook Form",
          "Axios",
          "Recharts",
          "React-Bootstrap",
          "SCSS",
          "styled-components",
          "ESLint",
        ].map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>

      <Title icon="icon-box" text="試試看" />
      <div className="feature-grid">
        <div className="feature">
          <h5>
            <i className="icon-user"></i>帳號維護
          </h5>
          <p>
            到「使用者帳號維護」點任一筆「維護」，修改資料後存檔，再看「歷程記錄」分頁會多一筆異動。
          </p>
        </div>
        <div className="feature">
          <h5>
            <i className="icon-key"></i>權限群組
          </h5>
          <p>
            在「權限功能群組設定」選一個群組、取消勾選某些功能後存檔，用該群組的帳號登入時選單就會跟著變。
          </p>
        </div>
        <div className="feature">
          <h5>
            <i className="icon-bullhorn1"></i>公告
          </h5>
          <p>新增一則上架中的公告，回到首頁就會出現在「最新消息」。</p>
        </div>
      </div>

      <div className="rim mt-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div className="text-muted small">
          {USE_MOCK
            ? "目前使用瀏覽器內 mock 後端，資料只存在這個分頁（sessionStorage），關閉後即重置。"
            : "目前連線到真實後端 API。"}
        </div>
        <div className="d-flex gap-2">
          <Button
            text="原始碼"
            icon="icon-github"
            variant={ButtonVariant.outlinePrimary}
            onClick={() => window.open(LINKS.github, "_blank", "noopener")}
          />
          {USE_MOCK && (
            <Button
              text="重置 Demo 資料"
              icon="icon-arrows-rotate-reverse"
              variant={ButtonVariant.secondary}
              onClick={() => setConfirm(true)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default About;
