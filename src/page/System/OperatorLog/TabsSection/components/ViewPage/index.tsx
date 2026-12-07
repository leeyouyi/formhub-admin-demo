import Table from "components/Table";
import { columns, EnumDetail, Idetail, ViewSectionProps } from "./init";
import { useEffect } from "react";
import { operationApi } from "api/system/operatorLog";
import { OperationOneReq } from "api/system/operatorLog/type";
import { TableRendeCell } from "components/Table/init";

const ViewSection = (props: ViewSectionProps) => {
  const { formReturn } = props;
  const { watch, setValue } = formReturn;
  const rowDetail = watch("rowDetail");
  const viewDetail = watch("viewDetail");

  const getApi = async (req: OperationOneReq) => {
    const response = await operationApi.getOneOperation(req);
    const { payload } = response.data;
    if (payload) {
      setValue("viewDetail", [payload]);
    }
  };

  useEffect(() => {
    if (rowDetail?.id !== "") {
      getApi({ id: rowDetail?.id });
    }
  }, [rowDetail?.id]);

  const renderCell = ({ row, field }: TableRendeCell<Idetail>) => {
    type k = keyof typeof row;
    const col = field as k;

    switch (field) {
      case EnumDetail.fnc:
        return (
          <pre style={{ textAlign: "left" }}>
            <code>{row[EnumDetail.response]}</code>
          </pre>
        );
      default:
        return row[col];
    }
  };
  return (
    <>
      <Table columns={columns} data={viewDetail} renderCell={renderCell} />
    </>
  );
};

export default ViewSection;
