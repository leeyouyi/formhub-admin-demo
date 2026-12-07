import Table from "components/Table";
import { columns, EnumDetail, HistoryRecordProps, Idetail } from "./init";
import { TableRendeCell } from "components/Table/init";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import { useEffect, useState } from "react";
import { roleSettingApi } from "api/account/roleSetting";
import { PasswordPoliciesIdReq } from "api/account/roleSetting/type";
import Dialog from "components/Dialog";
import { DialogSize } from "components/Dialog/init";
import RowDetail from "./RowDetail";

const HistoryRecord = (props: HistoryRecordProps) => {
  const { formReturn } = props;
  const { setValue, watch } = formReturn;
  const detail = watch("detail");
  const rowDetail = watch("rowDetail");
  const reloadCount = watch("reloadCount");
  const [show, setShow] = useState(false);

  const getDetail = (req: PasswordPoliciesIdReq) => async () => {
    setShow(true);
    const response = await roleSettingApi.detail(req);
    const { payload } = response.data;
    const data = {
      ...payload,
      secretMinLength: String(payload.secretMinLength),
      secretValidDays: String(payload.secretValidDays),
      secretMinChangeDays: String(payload.secretMinChangeDays),
      secretReuseLimit: String(payload.secretReuseLimit),
      accountLockThreshold: String(payload.accountLockThreshold),
    };
    setValue("rowDetail", data);
  };

  const getApi = async () => {
    const response = await roleSettingApi.logs();
    const { payload } = response.data;
    const data = payload.map((item) => {
      return {
        ...item,
        [EnumDetail.no]: String(item.no),
      };
    });

    setValue("detail", data);
  };

  useEffect(() => {
    getApi();
  }, []);

  useEffect(() => {
    if (reloadCount > 0) {
      getApi();
    }
  }, [reloadCount]);

  const handleClose = () => {
    setShow(false);
  };
  const handleSubmit = () => {
    setShow(false);
  };

  const renderCell = ({ row, field }: TableRendeCell<Idetail>) => {
    type k = keyof typeof row;
    const col = field as k;

    switch (field) {
      case EnumDetail.fnc:
        return (
          <Button
            text="調閱"
            variant={ButtonVariant.primary}
            size="btn-sm"
            onClick={getDetail({ id: row[EnumDetail.id] })}
          />
        );
      default:
        return row[col];
    }
  };

  return (
    <>
      <Dialog
        size={DialogSize.full}
        show={show}
        onClose={handleClose}
        onSubmit={handleSubmit}
        onlyConfirm
        title="密碼原則歷程記錄明細"
      >
        <RowDetail rowData={rowDetail} />
      </Dialog>
      <Table columns={columns} data={detail} renderCell={renderCell} />
    </>
  );
};

export default HistoryRecord;
