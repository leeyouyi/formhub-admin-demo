import classNames from "classnames";
import { useEffect, useState } from "react";
import { DialogProps, DialogSize } from "../init";
import Button from "components/Button";
import { ButtonVariant } from "components/Button/init";

interface ConfirmDialogProps extends DialogProps {
  text: string;
}

const ConfirmDialog = (props: ConfirmDialogProps) => {
  const {
    show,
    onClose,
    onSubmit,
    title = "系統訊息",
    header,
    confirmBtn = "確認",
    text,
    size = DialogSize.md,
  } = props;

  const [modalShow, setModalShow] = useState(false);
  const [transform, setTransform] = useState(false);

  const handleCancel = () => {
    onClose();
  };

  const handleSubmit = () => {
    onSubmit();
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
              {/* <BtnGroup> */}
              <Button
                text="取消"
                variant={ButtonVariant.outlinePrimary}
                className="waves-light"
                onClick={handleCancel}
              />
              <Button
                text={confirmBtn}
                variant={ButtonVariant.primary}
                className="waves-light"
                onClick={handleSubmit}
              />
              {/* </BtnGroup> */}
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

export default ConfirmDialog;
