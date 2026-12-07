import BtnGroup from "components/BtnGroup";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import GridForm from "components/GridForm";
import Input from "components/Input";
import { Emaster, nameMaster, QuerySectionProps } from "./init";
import Select from "components/Select";
import Title from "components/Title";
import DetailTree from "../DetailTree";
import { GroupSettingForm, IGroupData } from "../init";
import { useEffect, useRef } from "react";
import { groupSettingApi } from "api/account/groupSetting";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import { useAppDispatch } from "store/hooks";

function QuerySection(props: QuerySectionProps) {
  const { formReturn } = props;
  const { control, handleSubmit, watch, setValue } = formReturn;
  const showRight = watch("showRight");
  const master = watch("master");
  const rowDetail = watch("rowDetail");
  const payload = watch("payload");
  const manageTypeOptions = payload?.manageTypeOptions;
  const idsRef = useRef<string[]>([]);
  const dispatch = useAppDispatch();

  const handleSave = async (input: GroupSettingForm) => {
    const { master } = input;
    const req = {
      ...master,
      id: rowDetail.id,
    };
    const response = await groupSettingApi.saveGroup(req);
    const { msg, code } = response.data;
    if (msg) {
      dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
      getApi();
    }
  };

  const getApi = async () => {
    const response = await groupSettingApi.preload();
    const { payload } = response.data;
    if (payload) {
      setValue("payload", payload);
    }
  };

  const rows = [
    {
      fields: [
        {
          title: "帳號群組名稱",
          child: (
            <Input
              control={control}
              name={nameMaster(Emaster.name)}
              placeholder="請輸入帳號群組名稱"
            />
          ),
        },
        {
          title: "管理層級",
          child: (
            <Select
              control={control}
              name={nameMaster(Emaster.manageType)}
              options={manageTypeOptions}
            />
          ),
        },
      ],
    },
  ];

  const filterData = (data: IGroupData[]) => {
    data.forEach((item) => {
      const click = item.click;
      if (click) {
        if (idsRef.current.indexOf(item.id) === -1) {
          idsRef.current.push(item.id);
        }
      }
      if (item.children.length > 0) {
        filterData(item.children);
      }
    });
  };

  const handleChecked = (data: IGroupData[]) => {
    idsRef.current = [];
    filterData(data);
    const mapMaster = {
      ...master,
      authorizationIds: idsRef.current,
    };
    setValue("master", mapMaster);
  };

  useEffect(() => {
    if (manageTypeOptions) {
      const mapMaster = {
        ...master,
        manageType: manageTypeOptions[0].value,
      };
      setValue("master", mapMaster);
    }
  }, [manageTypeOptions]);

  return (
    showRight && (
      <div className="flex-fill ps-lg-2 demo-tree">
        <form onSubmit={handleSubmit(handleSave)}>
          <GridForm rows={rows} />
          <Title icon="icon-grid-round-2-plus titicon" text="選單功能設定" />
          <DetailTree formReturn={formReturn} onChecked={handleChecked} />
          <BtnGroup>
            <Button
              text="存檔"
              icon="icon-floppy-disk1 me-1"
              variant={ButtonVariant.primary}
              type="submit"
            />
          </BtnGroup>
        </form>
      </div>
    )
  );
}

export default QuerySection;
