import { Form } from "react-bootstrap";

export interface SelectOption {
  value: string | number;
  label: string;
}

interface IconSelectProps {
  options: SelectOption[];
  placeholder?: string;
  error?: boolean;
  errorMsg?: string;
  style?: React.CSSProperties | undefined;
  onChange: (value: string) => void;
  value: string;
}

const IconSelect = (props: IconSelectProps) => {
  const {
    placeholder = "",
    options,
    error,
    errorMsg,
    style,
    value,
    onChange,
  } = props;

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };

  return (
    <>
      <div className="form-group">
        <div className="input-group py-2 loginset">
          <span className="d-flex align-items-center p-1 pe-2">
            <i className="icon-building-magnifying-glass"></i>
          </span>
          <div className="dropdown bootstrap-select" style={style}>
            <Form.Select
              className="selectpicker"
              data-width="100%"
              data-size="3"
              data-container="body"
              title={placeholder}
              style={{ borderRadius: "10px", fontSize: "16px" }}
              onChange={handleChange}
              value={value}
            >
              {/* {placeholder && (
                <option value="" disabled selected hidden>
                  {placeholder}
                </option>
              )} */}
              {options &&
                options.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
            </Form.Select>
            {error && <span className="help-block">{errorMsg}</span>}
          </div>
        </div>
      </div>
    </>
  );
};
export default IconSelect;
