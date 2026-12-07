import classNames from "classnames";
import { useState } from "react";

interface IconInputPassword
  extends React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  icon: string;
  error?: boolean;
  errorText?: string;
}

const IconInputPassword = (props: IconInputPassword) => {
  const {
    icon,
    value,
    onChange,
    error,
    errorText = "請填寫這個欄位",
    ...other
  } = props;
  const [show, setShow] = useState(false);

  const handleEyeClick = () => {
    setShow(!show);
  };

  return (
    <>
      <div className="form-group">
        <div className="input-group py-2">
          <span className="d-flex align-items-center p-1 pe-2">
            <i className={icon}></i>
          </span>
          <input
            type={!show ? "password" : "text"}
            className="form-control"
            {...other}
            autoComplete="off"
            value={value}
            onChange={onChange}
          />
          <div
            className={classNames(
              "d-flex align-items-center input-group-iconbtn p-1",
              !show ? "show-password" : ""
            )}
          >
            <a>
              <i className="password-eye" onClick={handleEyeClick}></i>
            </a>
          </div>
        </div>
        {error && (
          <span
            className="help-block"
            style={{
              position: "relative",
              top: "-10px",
              paddingLeft: "30px",
              color: error ? "red" : "",
            }}
          >
            {errorText}
          </span>
        )}
      </div>
    </>
  );
};

export default IconInputPassword;
