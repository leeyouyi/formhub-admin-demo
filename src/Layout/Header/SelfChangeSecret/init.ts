import { FieldPath, Path, UseFormReturn } from "react-hook-form";

export enum Emaster {
  currentSecret = "currentSecret",
  newSecret = "newSecret",
  confirmNewSecret = "confirmNewSecret",
}

export interface Imaster {
  [Emaster.currentSecret]: string;
  [Emaster.newSecret]: string;
  [Emaster.confirmNewSecret]: string;
}

export const useInitMaster = (): Imaster => ({
  [Emaster.currentSecret]: "",
  [Emaster.newSecret]: "",
  [Emaster.confirmNewSecret]: "",
});

export interface SelfChangeSecretForm {
  master: Imaster;
}

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<SelfChangeSecretForm> => `master.${field}`;

export interface SelfChangeSecretProps {
  formReturn: UseFormReturn<SelfChangeSecretForm>;
}
