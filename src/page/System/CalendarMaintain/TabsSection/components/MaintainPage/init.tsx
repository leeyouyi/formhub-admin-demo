import { Path, FieldPath, UseFormReturn } from "react-hook-form";
import { CalendarsForm } from "page/System/CalendarMaintain/init";
import { Iradio } from "components/RadioGroup";

export enum Emaster {
  date = "date",
  memo = "memo",
  dayType = "dayType",
}

export interface Imaster {
  [Emaster.date]: Date | null;
  [Emaster.memo]: string;
  [Emaster.dayType]: string;
}

export const useInitMaster = () => ({
  [Emaster.date]: null,
  [Emaster.memo]: "",
  [Emaster.dayType]: "",
});

// export const useInitRowDetail = () => ({
//   [Emaster.date]: null,
//   [Emaster.memo]: "",
//   [Emaster.dayType]: "",
// });

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<MaintainPageForm> => `master.${field}`;

export interface MaintainPageForm {
  master: Imaster;
  options: Iradio[];
}

export interface MaintainPageProps {
  formReturn: UseFormReturn<CalendarsForm>;
}

export interface Holidays {
  date: string;
  holidayName: string;
}
