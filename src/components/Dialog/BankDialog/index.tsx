import Table from "components/Table";
import Dialog from "..";
import { DialogProps } from "../init";
import {
  BankDetail,
  BankDialogForm,
  columns,
  Emaster,
  nameMaster,
  useInitDetail,
  useInitMaster,
} from "./init";
import Input from "components/Input";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import { useForm } from "react-hook-form";
import { useEffect } from "react";

interface BankDialogProps extends DialogProps {
  data: BankDetail[];
  onBankSubmit: (data: BankDetail[]) => void;
  readOnly?: boolean;
}

const BankDialog = (props: BankDialogProps) => {
  const { show, data, onSubmit, onBankSubmit, readOnly } = props;

  const initMaster = useInitMaster();
  const initDetail = useInitDetail();
  const formReturn = useForm<BankDialogForm>({
    defaultValues: {
      master: initMaster,
      detail: initDetail,
      originDetail: initDetail,
    },
  });
  const { control, watch, handleSubmit, setValue } = formReturn;

  const detail = watch("detail");
  const originDetail = watch("originDetail");

  const handleSave = () => {
    onBankSubmit(detail);
    onSubmit();
  };

  const handleRowClick = (row: BankDetail) => () => {
    const data = detail.map((item) => {
      if (item.id === row.id) {
        return {
          ...item,
          selected: !row.selected,
        };
      }
      return item;
    });
    setValue("detail", data);
  };

  const handleSelect = (row: BankDetail, checked: boolean) => {
    const newDetail = detail.map((item) => {
      if (item.id === row.id) {
        return {
          ...item,
          selected: checked,
        };
      } else {
        return { ...item };
      }
    });
    setValue("detail", newDetail);
  };

  const handleSearch = (input: BankDialogForm) => {
    const { master } = input;
    const { bankCode } = master;
    if (bankCode === "") {
      setValue("detail", originDetail);
      return;
    }
    const data = originDetail.filter((item) => {
      return item.code.includes(bankCode);
    });
    setValue("detail", data);
  };

  useEffect(() => {
    setValue("detail", data);
    setValue("originDetail", data);
  }, [data]);

  return (
    <Dialog {...props} onSubmit={handleSave} show={show}>
      <form onSubmit={handleSubmit(handleSearch)}>
        <div className="rim">
          <div className="edit-form">
            {!readOnly && (
              <div className="tb-single-rwd mb-1 tb-single-rwd-modal">
                <div className="td hd">部門代碼</div>
                <div className="td">
                  <div className="form-group">
                    <ul className="inline-table">
                      <li>
                        <Input
                          control={control}
                          name={nameMaster(Emaster.bankCode)}
                          placeholder="請輸入部門代碼"
                        />
                      </li>
                      <li>
                        <Button
                          variant={ButtonVariant.warning}
                          icon="icon-magnifying-glass me-1"
                          text="查詢"
                          size="btn-sm"
                          className="ms-1"
                          type="submit"
                        />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
            {show && (
              <Table
                Nobg
                columns={
                  !readOnly
                    ? columns
                    : columns.filter((item) => item.field !== "selected")
                }
                data={detail}
                paginator
                onSelected={handleSelect}
                onRowClick={handleRowClick}
              />
            )}
          </div>
        </div>
      </form>
    </Dialog>
  );
};

export default BankDialog;
