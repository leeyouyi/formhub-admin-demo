import { Ioption } from "api/common";
import { FieldPath, Path } from "react-hook-form";

export enum Emaster {
  bankCode = "bankCode",
}

export interface Imaster {
  [Emaster.bankCode]: string;
}

export const useInitMaster = (): Imaster => ({
  [Emaster.bankCode]: "",
});

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<BankDialogForm> => `master.${field}`;

export enum EnumBankDetail {
  id = "id",
  selected = "selected",
  code = "code",
  name = "name",
  type = "type",
}

export interface BankDetail {
  [EnumBankDetail.id]: string;
  [EnumBankDetail.selected]: boolean;
  [EnumBankDetail.code]: string;
  [EnumBankDetail.name]: string;
  [EnumBankDetail.type]: string;
}

export const columns = [
  {
    title: "",
    field: EnumBankDetail.selected,
    width: "5%",
  },
  {
    title: "部門代碼",
    field: EnumBankDetail.code,
    width: "10%",
  },
  {
    title: "部門名稱",
    field: EnumBankDetail.name,
    width: "85%",
    className: "text-start",
  },
];

export const useInitDetail = (): BankDetail[] => [];

export interface BankDialogForm {
  master: Imaster;
  detail: BankDetail[];
  originDetail: BankDetail[];
}

export const refMapfn = (
  options: Ioption[],
  codeArr: string[],
  type: string
) => {
  const list = options.map((item, i) => {
    const selected = codeArr.includes(item.value);
    return {
      [EnumBankDetail.id]: String(i + 1),
      [EnumBankDetail.selected]: selected,
      [EnumBankDetail.code]: item.value,
      [EnumBankDetail.name]: item.label,
      [EnumBankDetail.type]: type,
    };
  });
  return list;
};

export const refMapSelected = (refList: BankDetail[], selected: boolean) => {
  return refList.map((item) => {
    return {
      ...item,
      selected: selected,
    };
  });
};
