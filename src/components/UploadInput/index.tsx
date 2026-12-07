import { Attachments } from "api/system/announcement/type";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import { useAppDispatch } from "store/hooks";

interface UploadInputProps {
  name: string;
  file?: Attachments;
  onFile: (file: File | null) => void;
  onDownload: (id: string) => void;
}

const UploadInput = (props: UploadInputProps) => {
  const { file, name, onFile, onDownload } = props;

  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const dispatch = useAppDispatch();
  /** 選擇檔案 */
  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    if (e.target.files != null) {
      const currentFile = e.target.files[0];
      const size = currentFile.size;
      // 檔案大小超過10MB
      if (size > 10 * 1024 * 1024) {
        dispatch(
          setRtnMsg({ show: true, msg: "檔案大小超過10M", isError: true })
        );
        if (inputRef.current !== null) {
          inputRef.current.value = "";
        }
        return;
      }
      onFile(currentFile);
      setFileName(currentFile.name);
      if (inputRef.current !== null) {
        inputRef.current.value = "";
      }
    }
  };

  useEffect(() => {
    if (file && file.name !== "") {
      setFileName("");
    }
  }, [file, file?.name]);

  return (
    <div>
      <ul className="inline-flex mb10">
        <li>
          <a className="btn btn-primary-line btn-file d-flex">
            <input
              style={{ minWidth: "350px" }}
              className="py-1"
              type="file"
              ref={inputRef}
              name={name}
              // value={file?.name}
              onChange={handleChange}
            />
          </a>
        </li>
        {file?.name && fileName === "" && (
          <a
            style={{ cursor: "pointer" }}
            className="d-flex  mr-2"
            onClick={() => {
              onDownload(file?.id);
            }}
          >
            {`${file?.name}.${file.type}`}
          </a>
        )}
        {fileName && <span className="text-muted">{fileName}</span>}

        {/* <li className="mt5 text-muted">檔案僅能上傳檔檔格式為pdf</li> */}
      </ul>
    </div>
  );
};

export default UploadInput;
