import classNames from "classnames";
import { DialogProps, DialogSize } from "./init";
import { useEffect, useState } from "react";
import { useAppDispatch } from "store/hooks";
import { doContentClick } from "store/features/contentClickSlice";

const Dialog = (props: DialogProps) => {
  const {
    show,
    onClose,
    onSubmit,
    title = "系統訊息",
    header,
    children,
    footer,
    onlyConfirm = false,
    isCancleBtn = !onlyConfirm,
    cancelBtn = "取消",
    confirmBtn = !onlyConfirm ? "儲存" : "確認",
    size = DialogSize.lg,
    closeable = true,
    confirmBtnType = "button",
    backgroundClick = true,
  } = props;

  const [modalShow, setModalShow] = useState(false);
  const [transform, setTransform] = useState(false);
  const [isClick, setIsClick] = useState(false);
  const dispatch = useAppDispatch();

  const handleClose = () => {
    onClose();
  };

  const handleSubmit = () => {
    onSubmit();
  };

  const handleClick = () => {
    if (backgroundClick) {
      handleClose();
      return;
    }
    setIsClick(true);
    setTimeout(() => {
      setIsClick(false);
    }, 300);
  };

  useEffect(() => {
    const body = document.querySelector("body");
    if (show) {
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
        style={{ display: modalShow ? "block" : "none" }}
        className={classNames(
          "modal fade modal-selectUnit",
          `${transform ? "show" : ""}`,
          `${isClick ? "modal-static" : ""}`
        )}
        onClick={handleClick}
      >
        <div
          className={classNames(
            "modal-dialog",
            size !== DialogSize.full ? `modal-${size}` : DialogSize.full
          )}
          onClick={(e) => {
            e.stopPropagation();
            dispatch(doContentClick());
          }}
        >
          <div className="modal-content">
            <div className="modal-header">
              {header && header}
              {!header && <h4 className="modal-title">{title}</h4>}
              {closeable && (
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={() => onClose()}
                />
              )}
            </div>
            <div
              className="modal-body"
              onClick={(e) => {
                e.stopPropagation();
                dispatch(doContentClick());
              }}
            >
              {children}
            </div>
            <div className="modal-footer">
              {footer ? (
                footer
              ) : (
                <>
                  {isCancleBtn && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary rounded-pill"
                      onClick={handleClose}
                    >
                      {cancelBtn}
                    </button>
                  )}

                  <button
                    type={confirmBtnType}
                    className="btn btn-primary rounded-pill"
                    onClick={handleSubmit}
                  >
                    {confirmBtn}
                  </button>
                </>
              )}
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

export default Dialog;
