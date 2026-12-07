import classNames from "classnames";
import { Form } from "react-bootstrap";
import {
  Control,
  Controller,
  ControllerProps,
  FieldError,
  FieldPath,
  FieldPathValue,
  FieldValues,
  UseFormReturn,
} from "react-hook-form";

export interface SelectOption {
  value: string | number;
  label: string;
}

interface SelectProps<
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
> extends Omit<
    React.DetailedHTMLProps<
      React.InputHTMLAttributes<HTMLSelectElement>,
      HTMLSelectElement
    >,
    "name" | "required" | "onChange"
  > {
  options: SelectOption[];
  placeholder?: string;
  error?: FieldError | undefined;
  errorMsg?: string;
  style?: React.CSSProperties | undefined;
  control?: Control<FieldPathValue<FieldValues, FieldPath<FieldValues>>>;
  name: TFieldPath;
  rules?: ControllerProps["rules"];
  disabled?: boolean;
  required?: boolean;
  onChange?: (value: string) => void;
  formReturn?: UseFormReturn<TFieldValues>;
  errorText?: string;
}

const Select = <
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
>(
  props: SelectProps<TFieldValues, TFieldPath>
) => {
  const {
    placeholder = "",
    options,
    error,
    errorText = "請填寫這個欄位",
    style,
    name,
    required,
    rules = required ? { required: true } : undefined,
    control,
    disabled,
    value,
    onChange,
  } = props;

  return (
    <>
      {control ? (
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field }) => {
            const { onChange: fieldChange, value: fieldValue } = field;
            return (
              <div
                className={classNames("form-group", error ? "has-error" : "")}
              >
                <div className="dropdown bootstrap-select" style={style}>
                  <Form.Select
                    className="selectpicker"
                    data-width="100%"
                    data-size="3"
                    data-container="body"
                    title={placeholder}
                    style={{ borderRadius: "10px", fontSize: "16px" }}
                    onChange={(e) => {
                      fieldChange(e.target.value);
                      if (onChange) onChange(e.target.value);
                    }}
                    value={fieldValue ?? value}
                    disabled={disabled}
                  >
                    {placeholder && (
                      <option value="" disabled selected hidden>
                        {placeholder}
                      </option>
                    )}
                    {options &&
                      options.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                  </Form.Select>
                  {error && (
                    <span className={"help-block"}>
                      {error.message ? error.message : errorText}
                    </span>
                  )}
                </div>
              </div>
            );
          }}
        />
      ) : (
        <div className={classNames("form-group", error ? "has-error" : "")}>
          <div className="dropdown bootstrap-select" style={style}>
            <Form.Select
              className="selectpicker"
              data-width="100%"
              data-size="3"
              data-container="body"
              title={placeholder}
              style={{ borderRadius: "10px", fontSize: "16px" }}
              onChange={(e) => {
                if (onChange) onChange(e.target.value);
              }}
              value={value}
              disabled={disabled}
            >
              {placeholder && (
                <option value="" disabled selected hidden>
                  {placeholder}
                </option>
              )}
              {options &&
                options.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
            </Form.Select>
            {error && (
              <span className={"help-block"}>
                {error.message ? error.message : errorText}
              </span>
            )}
          </div>
        </div>
      )}
    </>
  );
};
export default Select;
