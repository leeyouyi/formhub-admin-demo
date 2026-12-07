interface IconInputCode
  extends React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  > {
  icon: string;
  error?: boolean;
  errorText?: string;
  src: string;
  onCaptcha: () => void;
}

const IconInputCode = (props: IconInputCode) => {
  const {
    icon,
    value,
    onChange,
    error,
    errorText = "請填寫這個欄位",
    src,
    onCaptcha,
    ...other
  } = props;

  return (
    <>
      <div className="form-group">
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
          <span className="d-flex align-items-center p-1 code">
            <img src={`${src}`} />
          </span>
          <div
            className="d-flex align-items-center input-group-iconbtn p-1"
            onClick={onCaptcha}
          >
            <a>
              <i className="icon-arrows-rotate-reverse"></i>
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

export default IconInputCode;
