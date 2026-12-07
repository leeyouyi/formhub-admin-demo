import { useEffect, useState } from "react";
import {
  Control,
  Controller,
  FieldPath,
  FieldPathValue,
  FieldValues,
} from "react-hook-form";

export interface Iradio {
  value: string;
  label: string;
  checked: boolean;
}

export interface RadioProps<
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
> extends Omit<
    React.DetailedHTMLProps<
      React.InputHTMLAttributes<HTMLInputElement>,
      HTMLInputElement
    >,
    "name" | "required"
  > {
  control: Control<FieldPathValue<FieldValues, FieldPath<FieldValues>>>;
  name: TFieldPath;
  label: string;
  value: string;
}

const Radio = <
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
>(
  props: RadioProps<TFieldValues, TFieldPath>
) => {
  const { name, control, label, value, checked } = props;
  const id = String(name + label + value);

  const [checkedValue, setCheckedValue] = useState(checked);

  useEffect(() => {
    setCheckedValue(checked);
  }, [checked]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const { onChange } = field;
        return (
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              id={id}
              checked={checkedValue}
              name={name}
              value={value}
              onChange={(e) => {
                if (e.target.checked) {
                  onChange(e.target.value);
                }
              }}
            />
            <label className="form-check-label" htmlFor={id}>
              {label}
            </label>
          </div>
        );
      }}
    />
  );
};

export default Radio;
