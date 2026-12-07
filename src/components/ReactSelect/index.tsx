import { Ioption } from "api/common";
import classNames from "classnames";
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
import StateManagerProps, { MultiValue } from "react-select";
import Select from "react-select";

type SelectProps = typeof StateManagerProps;

interface ReactSelectProps<
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
> extends Omit<SelectProps, "name" | "required" | "onChange" | "options"> {
  placeholder?: string;
  error?: FieldError | undefined;
  errorMsg?: string;
  style?: React.CSSProperties | undefined;
  control?: Control<FieldPathValue<FieldValues, FieldPath<FieldValues>>>;
  name: TFieldPath;
  rules?: ControllerProps["rules"];
  disabled?: boolean;
  required?: boolean;
  onChange?: (value: MultiValue<Ioption>) => void;
  formReturn?: UseFormReturn<TFieldValues>;
  errorText?: string;
  options: Ioption[];
  // defaultValue?: PropsValue<Ioption>;
}

const ReactSelect = <
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
>(
  props: ReactSelectProps<TFieldValues, TFieldPath>
) => {
  const {
    placeholder = "請選擇",
    options,
    error,
    errorText = "請填寫這個欄位",
    style,
    name,
    required,
    rules = required ? { required: true } : undefined,
    control,
    disabled,
    onChange,
  } = props;

  return (
    <>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => {
          const { onChange: fieldChange, value: fieldValue } = field;
          const valueArr = options.filter((item) =>
            fieldValue.includes(item.value)
          );
          return (
            <div className={classNames("form-group", error ? "has-error" : "")}>
              <div className="dropdown bootstrap-select zindex-3" style={style}>
                <Select
                  value={valueArr}
                  isMulti
                  options={options}
                  placeholder={placeholder}
                  isDisabled={disabled}
                  onChange={(e) => {
                    if (e === null) {
                      return;
                    }
                    const data = e as Ioption[];
                    const mapData = data.map((item) => item.value);
                    fieldChange(mapData);
                    if (onChange) onChange(e);
                  }}
                />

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
    </>
  );
};

export default ReactSelect;
