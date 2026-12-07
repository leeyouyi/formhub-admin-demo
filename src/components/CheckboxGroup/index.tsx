import classNames from "classnames";
import Checkbox, { Icheckbox } from "components/Checkbox";
import { useState, useEffect } from "react";
import { FieldError } from "react-hook-form";

export interface CheckboxGroupProps {
  data: Icheckbox[];
  name: string;
  onChange?: (e: Icheckbox[], obj?: Icheckbox) => void;
  hasIndeterminate?: boolean;
  readOnly?: boolean;
  error?: FieldError | undefined;
  errorText?: string;
  required?: boolean;
}

const CheckboxGroup = (props: CheckboxGroupProps) => {
  const {
    data,
    name,
    onChange,
    hasIndeterminate,
    readOnly,
    error,
    errorText = "請填寫這個欄位",
    required,
  } = props;

  const [list, setList] = useState(data);

  const handleChange = (obj: Icheckbox) => {
    const newData = list.map((item) => {
      if (obj.value === item.value) {
        return {
          ...item,
          checked: obj.checked,
        };
      }
      return item;
    });
    setList(newData);
    if (onChange) {
      onChange(newData, obj);
    }
  };

  useEffect(() => {
    if (data && data.length !== 0) {
      const mapData = data.map((item) => {
        return { ...item, name: name + item.value };
      });
      setList(mapData);
    }
  }, [data]);

  return (
    <div className={classNames("form-group", error ? "has-error" : "")}>
      {list.map((item, i) => {
        return (
          <Checkbox
            {...item}
            key={String(item.label + i)}
            inputClassName={item.className}
            onChange={handleChange}
            name={name}
            hasIndeterminate={hasIndeterminate}
            readOnly={readOnly}
          />
        );
      })}
      {required && error && <span className={"help-block"}>{errorText}</span>}
    </div>
  );
};

export default CheckboxGroup;
