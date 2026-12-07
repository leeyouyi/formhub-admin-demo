import classNames from "classnames";
import { useEffect, useRef, useState } from "react";
import { DialogProps, DialogSize } from "../init";

interface AlertDialogProps extends DialogProps {
  text: string;
}
const AlertDialog = (props: AlertDialogProps) => {
  const {
    show,
    onClose,
    onSubmit,
    title = "系統訊息",
    header,
    text,
    confirmBtn: corfirmBtn = "確認",
    size = DialogSize.sm,
  } = props;

  const [modalShow, setModalShow] = useState(false);
  const [transform, setTransform] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const handleSubmit = () => {
    onSubmit();
    onClose();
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
        data-testid="alertDialog"
        style={{ display: modalShow ? "block" : "none", zIndex: 1056 }}
        className={classNames(
          "modal fade modal-delete",
          `${transform ? "show" : ""}`
        )}
      >
        <div className={`modal-dialog modal-dialog-centered modal-${size}`}>
          <div className="modal-content">
            <div className="modal-header">
              {header && header}
              {!header && <h4 className="modal-title">{title}</h4>}
            </div>
            <div className="modal-body" onClick={(e) => e.stopPropagation()}>
              {text}
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-warning"
                onClick={handleSubmit}
                ref={btnRef}
              >
                <i className="icon-check"></i>
                {corfirmBtn}
              </button>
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

export default AlertDialog;
