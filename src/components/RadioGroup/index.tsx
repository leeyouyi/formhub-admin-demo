import { useState, useEffect } from "react";
import {
  Control,
  Controller,
  ControllerProps,
  FieldError,
  FieldPath,
  FieldPathValue,
  FieldValues,
} from "react-hook-form";
import classNames from "classnames";
import { FormVerify } from "consts";

export interface Iradio {
  value: string;
  label: string;
  checked: boolean;
}

interface RadioGroupProps<
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
> {
  control: Control<FieldPathValue<FieldValues, FieldPath<FieldValues>>>;
  options: Iradio[];
  name: TFieldPath;
  error?: FieldError | undefined;
  errorText?: string;
  rules?: ControllerProps["rules"];
  required?: boolean;
  disabled?: boolean;
}

const RadioGroup = <
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
>(
  props: RadioGroupProps<TFieldValues, TFieldPath>
) => {
  const {
    options,
    name,
    control,
    error,
    errorText = "請填寫這個欄位",
    required,
    rules = required ? FormVerify.required : undefined,
    disabled = false,
  } = props;
  const [list, setList] = useState<Iradio[]>(options);

  const handleChange = (value: string) => {
    const data = list.map((item) => {
      if (item.value === value) {
        return {
          ...item,
          checked: true,
        };
      }
      return { ...item, checked: false };
    });
    setList(data);
  };

  useEffect(() => {
    if (options) {
      setList(options);
    }
  }, [options]);

  return (
    <>
      <Controller
        name={name}
        rules={rules}
        control={control}
        render={({ field }) => {
          const { onChange, value: v } = field;
          return (
            <div className={classNames("form-group", error ? "has-error" : "")}>
              {list?.map((item) => {
                const ischecked = item.value === v;
                const { value, label } = item;
                const id = String(name + label + value);
                return (
                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      id={id}
                      checked={ischecked}
                      name={name}
                      value={value}
                      onChange={(e) => {
                        handleChange(e.target.value);
                        onChange(value);
                      }}
                      disabled={disabled}
                    />
                    <label className="form-check-label" htmlFor={id}>
                      {label}
                    </label>
                  </div>
                );
              })}
              {error && (
                <span className={"help-block"}>
                  {error.message ? error.message : errorText}
                </span>
              )}
            </div>
          );
        }}
      />
    </>
  );
};

export default RadioGroup;
