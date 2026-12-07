import Table from "components/Table";
import Title from "components/Title";
import {
  columns,
  EnumDetail,
  HistoryRecordForm,
  HistoryRecordProps,
  Idetail,
  useInitDetail,
} from "./init";
import { TableRendeCell } from "components/Table/init";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import { useEffect, useState } from "react";
import { maintainApi } from "api/account/maintain";
import { LogOneReqId, LogReqId } from "api/account/maintain/type";
import { useForm } from "react-hook-form";
import HistoryDetail from "./HistoryDetail";
import Dialog from "components/Dialog";
import { DialogSize } from "components/Dialog/init";

const HistoryRecord = (props: HistoryRecordProps) => {
  const { formReturn } = props;
  const { watch } = formReturn;
  const rowDetail = watch("rowDetail");
  const reloadCount = watch("reloadCount");

  const initDetail = useInitDetail();
  const addFormReturn = useForm<HistoryRecordForm>({
    defaultValues: {
      detail: initDetail,
      info: {},
      notification: {},
    },
  });

  const { watch: watchAdd, setValue } = addFormReturn;
  const detail = watchAdd("detail");

  const [show, setShow] = useState(false);

  const handleClick = (row: Idetail) => () => {
    getOneLog({ id: rowDetail.id, "log-id": row.id });
  };

  const getOneLog = async (req: LogOneReqId) => {
    const response = await maintainApi.getOneLog(req);
    const { payload } = response.data;

    if (payload) {
      const { info, notification } = payload;
      setValue("info", info);
      setValue("notification", notification);
      setShow(true);
    }
  };

  const getLogs = async (req: LogReqId) => {
    const response = await maintainApi.getLogs(req);
    const { payload } = response.data;
    if (payload) {
      setValue("detail", payload);
    }
  };

  useEffect(() => {
    if (!rowDetail.id) return;
    getLogs({ id: rowDetail.id });
  }, [rowDetail.id]);

  useEffect(() => {
    if (reloadCount > 0) {
      getLogs({ id: rowDetail.id });
    }
  }, [reloadCount]);

  const renderCell = ({ row, field }: TableRendeCell<Idetail>) => {
    type k = keyof typeof row;
    const col = field as k;
    const { id } = row;
    switch (field) {
      case EnumDetail.fnc:
        return id ? (
          <Button
            text="調閱"
            variant={ButtonVariant.primary}
            onClick={handleClick(row)}
            size="btn-sm"
          />
        ) : (
          <></>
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
        onClose={() => setShow(false)}
        onSubmit={() => setShow(false)}
        onlyConfirm
        title="歷程記錄明細"
      >
        <HistoryDetail formReturn={formReturn} addFormReturn={addFormReturn} />
      </Dialog>

      <>
        <Title icon="icon-gear-complex titicon" text="歷程記錄" />
        <Table columns={columns} data={detail} renderCell={renderCell} />
      </>
    </>
  );
};

export default HistoryRecord;
