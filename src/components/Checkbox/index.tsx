import classNames from "classnames";
import { ReactNode, useEffect, useState } from "react";

export interface Icheckbox {
  value: string;
  checked: boolean;
  label: string;
  className?: string;
  points?: number;
}
export interface CheckboxProps
  extends Omit<
    React.DetailedHTMLProps<
      React.InputHTMLAttributes<HTMLInputElement>,
      HTMLInputElement
    >,
    "name" | "onChange"
  > {
  label: string;
  children?: ReactNode;
  onChange?: (item: Icheckbox) => void;
  name?: string;
  checked?: boolean;
  inputClassName?: string;
  hasIndeterminate?: boolean;
  readOnly?: boolean;
}

const Checkbox = (props: CheckboxProps) => {
  const {
    label,
    value,
    name = "",
    checked,
    children,
    className = "form-check-inline",
    inputClassName,
    hasIndeterminate,
    readOnly,
    onChange,
  } = props;
  const id = String(name + label + value);

  const [checkedValue, setCheckedValue] = useState(checked);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCheckedValue(!checkedValue);
    if (onChange) {
      onChange({
        value: value as string,
        checked: e.target.checked,
        label: label as string,
      });
    }
  };

  useEffect(() => {
    setCheckedValue(checked);
  }, [checked]);

  return hasIndeterminate ? (
    <div
      className={classNames("hummingbird-base form-check-inline", className)}
    >
      <label htmlFor={id}>
        <input
          className={classNames(inputClassName, readOnly ? "readOnly" : "")}
          type="checkbox"
          id={id}
          // name={name}
          checked={checkedValue}
          onChange={handleChange}
          readOnly={readOnly}
        />
        <span> {label}</span>
      </label>
      {children}
    </div>
  ) : (
    <div className={classNames("form-check", className)}>
      <input
        className="form-check-input"
        type="checkbox"
        id={id}
        // name={name}
        checked={checkedValue}
        onChange={handleChange}
      />
      <label className="form-check-label" htmlFor={id}>
        {label}
      </label>
      {children}
    </div>
  );
};

export default Checkbox;
