import classNames from "classnames";

interface IconInput
  extends React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  icon: string;
  error?: boolean;
  errorText?: string;
}

const IconInput = (props: IconInput) => {
  const {
    icon,
    value,
    onChange,
    error,
    errorText = "請填寫這個欄位",
    ...other
  } = props;

  return (
    <>
      <div className={classNames("form-group", error ? "has-error" : "")}>
        <div className="input-group py-2">
          <span className="d-flex align-items-center p-1 pe-2">
            <i className={icon}></i>
          </span>
          <input
            type="text"
            className="form-control"
            value={value}
            onChange={onChange}
            {...other}
          />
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

export default IconInput;
