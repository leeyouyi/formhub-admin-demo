import classNames from "classnames";
import { FormVerify } from "consts";
import { useEffect, useRef } from "react";
import {
  Control,
  Controller,
  ControllerProps,
  FieldError,
  FieldPath,
  FieldPathValue,
  FieldValues,
} from "react-hook-form";
import { selectContentClick } from "store/features/contentClickSlice";
import { useAppSelector } from "store/hooks";

export interface InputProps<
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
  control?: Control<FieldPathValue<FieldValues, FieldPath<FieldValues>>>;
  name: TFieldPath;
  rules?: ControllerProps["rules"];
  required?: boolean;
  isNumber?: boolean;
  dataList?: string[];
  showDataList?: boolean;
  onDataItemClick?: (value: string) => void;
  onDataListClose?: () => void;
}

const Input = <
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
>(
  props: InputProps<TFieldValues, TFieldPath>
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
    type = "text",
    isNumber,
    dataList,
    showDataList = false,
    onDataItemClick,
    onDataListClose,
    ...other
  } = props;
  const contentClick = useAppSelector(selectContentClick);
  const liIndex = useRef(0);
  const liRef = useRef<HTMLLIElement[]>([]);

  const handleDataItemClick = (value: string) => () => {
    if (onDataItemClick) {
      onDataItemClick(value);
    }
  };

  useEffect(() => {
    if (contentClick > 0 && onDataListClose) {
      onDataListClose();
      liIndex.current = 0;
    }
  }, [contentClick]);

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
                style={{ position: "relative" }}
                onClick={(e) => e.stopPropagation()}
              >
                <input
                  {...other}
                  type={type}
                  className="form-control"
                  value={fieldValue ?? value}
                  onChange={(e) => {
                    if (onChange) {
                      onChange(e);
                    }
                    if (isNumber && isNaN(Number(e.target.value))) {
                      return;
                    }
                    fieldChange(e);
                  }}
                  onKeyDown={(e) => {
                    if (showDataList && e.key === "ArrowDown") {
                      liRef.current[0].focus();
                    }
                  }}
                />

                {showDataList && dataList?.length !== 0 && (
                  <ul className="data-list">
                    {dataList?.map((item, i) => (
                      <li
                        ref={(li) => (liRef.current[i] = li as HTMLLIElement)}
                        key={"data-list-item" + i}
                        tabIndex={1}
                        className="data-list-item"
                        onClick={handleDataItemClick(item)}
                        onKeyDown={(e) => {
                          if (e.key === "ArrowDown") {
                            if (liIndex.current >= 4) {
                              return;
                            }
                            liIndex.current++;
                            const i = liIndex.current;
                            liRef.current[i].focus();
                          }
                          if (e.key === "ArrowUp") {
                            if (liIndex.current <= 0) {
                              return;
                            }
                            liIndex.current--;
                            const i = liIndex.current;
                            liRef.current[i].focus();
                          }
                          if (e.key === "Enter") {
                            handleDataItemClick(item)();
                          }
                        }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {error && (
                  <span className={"help-block"}>
                    {error.message ? error.message : errorText}
                  </span>
                )}
              </div>
            );
          }}
        />
      ) : (
        <div className={classNames("form-group", error ? "has-error" : "")}>
          <input
            {...other}
            type={type}
            className="form-control"
            value={value}
            onChange={(e) => {
              if (onChange) {
                onChange(e);
              }
              if (isNumber && isNaN(Number(e.target.value))) {
                return;
              }
            }}
          />
          {error && (
            <span className={"help-block"}>
              {error.message ? error.message : errorText}
            </span>
          )}
        </div>
      )}
    </>
  );
};

export default Input;
