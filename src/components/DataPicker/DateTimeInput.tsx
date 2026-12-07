import classNames from "classnames";
import { FormVerify } from "consts";
import {
  Control,
  Controller,
  ControllerProps,
  FieldError,
  FieldPath,
  FieldPathValue,
  FieldValues,
} from "react-hook-form";
import ReactInputMask from "react-input-mask";

export interface DateTimeInputProps<
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
> extends Omit<
    React.DetailedHTMLProps<
      React.InputHTMLAttributes<HTMLInputElement>,
      HTMLInputElement
    >,
    "name" | "required"
  > {
  error?: FieldError | undefined;
  errorText?: string;
  control: Control<FieldPathValue<FieldValues, FieldPath<FieldValues>>>;
  name: TFieldPath;
  rules?: ControllerProps["rules"];
  required?: boolean;
}

const DateTimeInput = <
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
>(
  props: DateTimeInputProps<TFieldValues, TFieldPath>
) => {
  const {
    error,
    name,
    required,
    rules = required ? FormVerify.required : undefined,
    control,
    errorText = "請填寫這個欄位",
    // ...other
  } = props;

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => {
        const { onChange, value } = field;
        return (
          <div className={classNames("form-group", error ? "has-error" : "")}>
            <ReactInputMask
              // {...other}
              mask={"99:99"}
              type="text"
              className="form-control"
              value={value}
              onChange={onChange}
            />

            {error && (
              <span className={"help-block"}>
                {error.message ? error.message : errorText}
              </span>
            )}
          </div>
        );
      }}
    />
  );
};

export default DateTimeInput;
