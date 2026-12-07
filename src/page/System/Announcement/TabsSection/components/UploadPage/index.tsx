import { announcementApi } from "api/system/announcement";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";
import GridForm from "components/GridForm";
import Title from "components/Title";
import { Emaster, UploadProps } from "./init";
import { useEffect, useState } from "react";
import UploadInput from "components/UploadInput";
import { Attachments } from "api/system/announcement/type";
import { HOST_API } from "config";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import { useAppDispatch } from "store/hooks";

const UploadPage = (props: UploadProps) => {
  const { attachments, onUpload, onRemove } = props;
  const dispatch = useAppDispatch();
  const [files, setFiles] = useState<Attachments[]>([]);

  const handleAdd = async (file: File) => {
    const form = new FormData();
    form.append("file", file);
    try {
      const response = await announcementApi.attachments(form);
      const { msg, code, payload } = response.data;
      if (code === "200") {
        const { id } = payload;
        onUpload(id, file);
      }

      if (msg) {
        dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      dispatch(setRtnMsg({ show: true, msg: "檔案上傳失敗", isError: true }));
    }
  };

  const handleFile = (id: string) => (file: File | null) => {
    onRemove(id);
    if (!file) {
      return;
    }
    handleAdd(file as File);
  };

  const hadnelDownload = async (id: string) => {
    window.open(`${HOST_API}/common/announcements/attachments/${id}`, "_blank");
  };

  const handleRemove = (id: string) => () => {
    const data = files.filter((item) => item.id !== id);
    setFiles(data);
    onRemove(id);
  };

  useEffect(() => {
    if (attachments.length > 0) {
      setFiles(attachments);
    }
  }, [attachments]);

  const rows2 = [
    {
      fields: [
        {
          title: "相關附件1",
          child: (
            <div className="inline-flex">
              <UploadInput
                file={files[0]}
                name={Emaster.file1}
                onFile={handleFile(files[0] ? files[0].id : "")}
                onDownload={hadnelDownload}
              />
              {files[0]?.id && (
                <Button
                  text={"刪除"}
                  variant={ButtonVariant.outlineWarning}
                  size="btn"
                  className="waves-light"
                  onClick={handleRemove(files[0].id)}
                />
              )}
            </div>
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "相關附件2",
          child: (
            <div className="inline-flex">
              <UploadInput
                file={files[1]}
                name={Emaster.file2}
                onFile={handleFile(files[1] ? files[1].id : "")}
                onDownload={hadnelDownload}
              />

              {files[1]?.id && (
                <Button
                  text={"刪除"}
                  variant={ButtonVariant.outlineWarning}
                  size="btn"
                  className="waves-light"
                  onClick={handleRemove(files[1].id)}
                />
              )}
            </div>
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "相關附件3",
          child: (
            <div className="inline-flex">
              <UploadInput
                file={files[2]}
                name={Emaster.file3}
                onFile={handleFile(files[2] ? files[2].id : "")}
                onDownload={hadnelDownload}
              />
              {files[2]?.id && (
                <Button
                  text={"刪除"}
                  variant={ButtonVariant.outlineWarning}
                  size="btn"
                  className="waves-light"
                  onClick={handleRemove(files[2].id)}
                />
              )}
            </div>
          ),
        },
      ],
    },
    {
      fields: [
        {
          title: "相關附件4",
          child: (
            <div className="inline-flex">
              <UploadInput
                file={files[3]}
                name={Emaster.file4}
                onFile={handleFile(files[3] ? files[3].id : "")}
                onDownload={hadnelDownload}
              />
              {files[3]?.id && (
                <Button
                  text={"刪除"}
                  variant={ButtonVariant.outlineWarning}
                  size="btn"
                  className="waves-light"
                  onClick={handleRemove(files[3].id)}
                />
              )}
            </div>
          ),
        },
      ],
    },
  ];

  return (
    <>
      <Title text="" />
      <GridForm rows={rows2} />
    </>
  );
};

export default UploadPage;
