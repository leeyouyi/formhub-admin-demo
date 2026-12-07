import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import PageTitle from "components/PageTitle";
import Title from "components/Title";
import GridForm from "components/GridForm";
import Input from "components/Input";
import Select from "components/Select";
import DataPicker from "components/DataPicker";
import RadioGroup from "components/RadioGroup";
import CheckboxGroup from "components/CheckboxGroup";
import { Icheckbox } from "components/Checkbox";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import BtnGroup from "components/BtnGroup";
import Table from "components/Table";
import Tabs from "components/Tabs";
import Tab from "components/Tabs/Tab";
import MsgDialog, { ImsgDialog } from "components/Dialog/MsgDialog";
import ConfirmDialog from "components/Dialog/ConfirmDialog";
import { FormVerify, initMsgObj } from "consts";
import { useAppDispatch } from "store/hooks";
import { setCurrentMenu } from "store/features/currentMenuSlice";

interface DemoForm {
  master: {
    name: string;
    email: string;
    dept: string;
    startDate: Date | null;
    priority: string;
  };
}

const deptOptions = [
  { value: "", label: "" },
  { value: "IT", label: "資訊部" },
  { value: "FIN", label: "財務部" },
  { value: "HR", label: "人力資源部" },
];

const priorityOptions = [
  { value: "N", label: "一般", checked: true },
  { value: "H", label: "急件", checked: false },
];

const columns = [
  { title: "表單編號", field: "id" },
  { title: "表單類別", field: "type" },
  { title: "申請人", field: "user" },
  { title: "金額 (NT$)", field: "amount" },
  { title: "狀態", field: "status" },
];

const types = ["採購申請單", "出差申請單", "費用報銷單", "請假單"];
const people = ["王小明", "陳怡君", "林志豪", "黃雅婷", "張家豪"];
const statuses = ["審核中", "已核准", "已退回"];
const rows = Array.from({ length: 23 }, (_, i) => ({
  id: `F${String(20261201 + i)}`,
  type: types[i % types.length],
  user: people[i % people.length],
  amount: ((i * 3721) % 48000 + 1200).toLocaleString(),
  status: statuses[i % statuses.length],
}));

const Code = ({ children }: { children: string }) => <pre>{children}</pre>;

const ComponentGallery = () => {
  const dispatch = useAppDispatch();
  const [msg, setMsg] = useState<ImsgDialog>(initMsgObj);
  const [confirmShow, setConfirmShow] = useState(false);
  const [checks, setChecks] = useState<Icheckbox[]>([
    { value: "MAIL", label: "Email 通知", checked: true },
    { value: "SMS", label: "簡訊通知", checked: false },
    { value: "APP", label: "App 推播", checked: false },
  ]);

  const formReturn = useForm<DemoForm>({
    defaultValues: {
      master: { name: "", email: "", dept: "", startDate: null, priority: "N" },
    },
  });
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = formReturn;

  useEffect(() => {
    dispatch(setCurrentMenu("showcase"));
  }, []);

  const onSubmit = (input: DemoForm) => {
    const picked = checks.filter((c) => c.checked).map((c) => c.label);
    setMsg({
      show: true,
      isError: false,
      msg: `驗證通過！\n姓名：${input.master.name}\n部門：${
        deptOptions.find((d) => d.value === input.master.dept)?.label
      }\n通知方式：${picked.join("、") || "（未選）"}`,
    });
  };

  const formRows = useMemo(
    () => [
      {
        fields: [
          {
            title: "申請人姓名",
            required: true,
            child: (
              <Input
                control={control}
                name="master.name"
                rules={FormVerify.required}
                error={errors.master?.name}
                errorText="請輸入姓名"
                placeholder="例如：王小明"
              />
            ),
          },
          {
            title: "Email",
            required: true,
            child: (
              <Input
                control={control}
                name="master.email"
                rules={FormVerify.email}
                error={errors.master?.email}
                errorText={errors.master?.email?.message || "請輸入 Email"}
                placeholder="name@company.test"
              />
            ),
          },
        ],
      },
      {
        fields: [
          {
            title: "申請部門",
            required: true,
            child: (
              <Select
                control={control}
                name="master.dept"
                options={deptOptions}
                rules={FormVerify.required}
                error={errors.master?.dept}
                errorText="請選擇部門"
                placeholder="請選擇..."
              />
            ),
          },
          {
            title: "預計開始日",
            child: <DataPicker control={control} name="master.startDate" />,
          },
        ],
      },
      {
        fields: [
          {
            title: "優先等級",
            child: (
              <RadioGroup
                control={control}
                name="master.priority"
                options={priorityOptions}
              />
            ),
          },
          {
            title: "通知方式",
            child: (
              <CheckboxGroup
                name="notify"
                data={checks}
                onChange={(data) => setChecks(data)}
              />
            ),
          },
        ],
      },
    ],
    [control, errors, checks]
  );

  return (
    <div className="container-fluid showcase">
      <MsgDialog
        {...msg}
        onClose={() => setMsg(initMsgObj)}
      />
      <ConfirmDialog
        show={confirmShow}
        text="確定要送出這張申請單嗎？"
        onClose={() => setConfirmShow(false)}
        onSubmit={() => {
          setConfirmShow(false);
          setMsg({ show: true, msg: "已送出（Demo）", isError: false });
        }}
      />
      <PageTitle title="共用元件展示" />

      <div className="lead-card">
        <h3>一套元件，撐起整個系統的每一頁</h3>
        <p>
          以下都是專案中實際使用的共用元件（位於 <code>src/components</code>）。
          表單元件統一包裝 react-hook-form 的 Controller，頁面只需要傳入
          <code>control</code>、<code>name</code> 與驗證規則；表格內建分頁、
          勾選與行動版卡片排版。新頁面大多只需組合這些元件即可完成。
        </p>
      </div>

      <Title icon="icon-file-lines" text="GridForm + 表單元件（含驗證）" />
      <div className="demo-block">
        <div className="demo-desc">
          不填任何欄位直接按「送出」，可以看到必填與 Email 格式驗證；全部填好後會用
          MsgDialog 顯示結果。
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <GridForm rows={formRows} />
          <BtnGroup>
            <Button
              text="清除"
              icon="icon-arrows-rotate-reverse"
              variant={ButtonVariant.outlinePrimary}
              onClick={() => reset()}
            />
            <Button text="送出" icon="icon-check" type="submit" />
          </BtnGroup>
        </form>
        <Code>{`const rows = [{ fields: [
  { title: "申請人姓名", required: true,
    child: <Input control={control} name="master.name"
             rules={FormVerify.required} error={errors.master?.name} /> },
  { title: "Email", required: true,
    child: <Input control={control} name="master.email" rules={FormVerify.email} /> },
]}];

<GridForm rows={rows} />`}</Code>
      </div>

      <Title icon="icon-list-ul" text="Table（分頁、狀態、操作按鈕）" />
      <div className="demo-block">
        <div className="demo-desc">
          共 23 筆假資料，切換頁碼與每頁筆數都由元件內部處理；縮小視窗寬度會變成卡片式排版。
        </div>
        <Table
          columns={columns}
          data={rows.map((r) => ({
            ...r,
            status: (
              <span>
                <i
                  className={
                    r.status === "已退回"
                      ? "icon-circle-xmark me-1"
                      : r.status === "審核中"
                      ? "icon-circle-exclamation text-warning me-1"
                      : "icon-circle-check me-1"
                  }
                ></i>
                {r.status}
              </span>
            ),
          }))}
          paginator
          pageSize={20}
          pageNumber={0}
        />
      </div>

      <Title icon="icon-bell-ring" text="Dialog 與 Button" />
      <div className="demo-block">
        <div className="rim">
          <div className="d-flex flex-wrap gap-2">
            <Button
              text="成功訊息"
              icon="icon-circle-check"
              onClick={() =>
                setMsg({ show: true, msg: "資料已存檔", isError: false })
              }
            />
            <Button
              text="錯誤訊息"
              icon="icon-circle-xmark"
              variant={ButtonVariant.warning}
              onClick={() =>
                setMsg({
                  show: true,
                  msg: "帳號或密碼不正確，請重新輸入",
                  isError: true,
                })
              }
            />
            <Button
              text="確認對話框"
              icon="icon-circle-exclamation"
              variant={ButtonVariant.outlinePrimary}
              onClick={() => setConfirmShow(true)}
            />
            <Button text="Outline Info" variant={ButtonVariant.outlineInfo} />
            <Button text="Secondary" variant={ButtonVariant.secondary} />
          </div>
        </div>
      </div>

      <Title icon="icon-layers" text="Tabs" />
      <div className="demo-block">
        <Tabs defaultActiveKey="a" id="demo-tabs">
          <Tab eventKey="a" title="基本資料">
            <p className="mb-0 text-muted">
              維護頁常見的「基本資料／通知設定／歷程記錄」分頁，就是用這個元件組成。
            </p>
          </Tab>
          <Tab eventKey="b" title="通知設定">
            <p className="mb-0 text-muted">分頁內容可以放任何元件。</p>
          </Tab>
          <Tab eventKey="c" title="歷程記錄">
            <p className="mb-0 text-muted">切換時保留各分頁自己的狀態。</p>
          </Tab>
        </Tabs>
      </div>
    </div>
  );
};

export default ComponentGallery;
