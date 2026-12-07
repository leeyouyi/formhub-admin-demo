import { Attachments } from "api/system/announcement/type";
import { FieldPath, Path } from "react-hook-form";

export enum Emaster {
  file1 = "file1",
  file2 = "file2",
  file3 = "file3",
  file4 = "file4",
}

export interface Imaster {
  [Emaster.file1]: File | null;
  [Emaster.file2]: File | null;
  [Emaster.file3]: File | null;
  [Emaster.file4]: File | null;
}

export const useInitMaster = () => ({
  [Emaster.file1]: null,
  [Emaster.file2]: null,
  [Emaster.file3]: null,
  [Emaster.file4]: null,
});

export const nameMaster = (
  field: Path<typeof Emaster>
): FieldPath<UploadPageForm> => `master.${field}`;

export interface UploadPageForm {
  master: Imaster;
}

export interface UploadProps {
  attachments: Attachments[];
  onUpload: (id: string, file: File) => void;
  onRemove: (id: string) => void;
}
