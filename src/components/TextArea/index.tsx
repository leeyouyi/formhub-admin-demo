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

export interface TextAreaProps<
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
> extends Omit<
    React.DetailedHTMLProps<
      React.TextareaHTMLAttributes<HTMLTextAreaElement>,
      HTMLTextAreaElement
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

const TextArea = <
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
>(
  props: TextAreaProps<TFieldValues, TFieldPath>
) => {
  const {
    error,
    name,
    required,
    rules = required ? FormVerify.required : undefined,
    control,
    errorText = "請填寫這個欄位",
    value,
    onChange,
    ...other
  } = props;

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => {
        const { onChange: fieldChange, value: fieldValue } = field;
        return (
          <div className={classNames("form-group", error ? "has-error" : "")}>
            <textarea
              {...other}
              className="form-control"
              value={fieldValue ?? value}
              onChange={(e) => {
                fieldChange(e);
                if (onChange) {
                  onChange(e);
                }
              }}
            />
            {error && <span className={"help-block"}>{errorText}</span>}
          </div>
        );
      }}
    />
  );
};

export default TextArea;
