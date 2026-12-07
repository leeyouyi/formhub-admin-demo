import classNames from "classnames";
import { useEffect, useRef, useState } from "react";
import { DialogProps, DialogSize } from "../init";
import BtnGroup from "components/BtnGroup";

export interface ImsgDialog {
  show: boolean;
  msg: string;
  isError?: boolean;
}
interface MsgDialogProps extends Omit<DialogProps, "onSubmit"> {
  msg: string;
  isError?: boolean;
  otherBtn?: string;
  onOther?: () => void;
  closeable?: boolean;
}

const MsgDialog = (props: MsgDialogProps) => {
  const {
    show,
    onClose,
    confirmBtn = "確定",
    size = DialogSize.md,
    msg,
    isError,
    otherBtn = "",
    onOther,
    closeable = true,
  } = props;

  const [modalShow, setModalShow] = useState(false);
  const [transform, setTransform] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    if (!closeable) {
      return;
    }
    onClose();
  };

  const handleConfirm = () => {
    if (!closeable) {
      if (onOther) {
        onOther();
      }
      return;
    }
    onClose();
  };

  const handleOther = () => {
    if (onOther) {
      onOther();
    }
  };

  useEffect(() => {
    const body = document.querySelector("body");
    if (show) {
      btnRef.current?.focus();
      if (body) {
        body.style.overflow = "hidden";
        body.style.paddingRight = "17px";
      }
      setModalShow(show);
      setTimeout(() => {
        setTransform(true);
      }, 150);
    }
    if (!show) {
      if (body) {
        body.style.overflow = "unset";
        body.style.paddingRight = "0px";
      }
      setTransform(false);
      setTimeout(() => {
        setModalShow(false);
      }, 150);
    }
  }, [show, transform]);

  return (
    <>
      <div
        style={{ display: modalShow ? "block" : "none", zIndex: "1056" }}
        className={classNames(
          "modal fade  modal-save",
          `${transform ? "show" : ""}`
        )}
        onClick={handleClick}
      >
        <div className={`modal-dialog  modal-${size}`}>
          <div className="modal-content">
            <div className="modal-body" onClick={(e) => e.stopPropagation()}>
              {msg && (
                <>
                  <p className="text-center">
                    <i
                      className={
                        !isError ? "icon-circle-check" : "icon-circle-xmark"
                      }
                      style={{ color: !isError ? "#1abc9c" : "#e85b0e" }}
                    ></i>
                    <span style={{ color: "#000" }}>{msg}</span>
                  </p>
                </>
              )}
              <BtnGroup>
                {otherBtn !== "" && (
                  <button
                    type="button"
                    className="btn btn-outline-primary rounded-pill"
                    data-bs-dismiss="modal"
                    onClick={handleOther}
                    style={{ marginRight: "10px" }}
                  >
                    {otherBtn}
                  </button>
                )}

                <button
                  type="button"
                  className="btn btn-primary rounded-pill"
                  data-bs-dismiss="modal"
                  onClick={handleConfirm}
                  ref={btnRef}
                >
                  {confirmBtn}
                </button>
              </BtnGroup>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{ display: show ? "block" : "none" }}
        className={"modal-backdrop fade show"}
      ></div>
    </>
  );
};

export default MsgDialog;
