import { forwardRef, useEffect, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { zhTW } from "date-fns/locale";
import CustomHeader from "./CustomHeader";
import renderMonthContent from "./renderMonthContent";
import {
  Control,
  Controller,
  ControllerProps,
  FieldError,
  FieldPath,
  FieldPathValue,
  FieldValues,
} from "react-hook-form";
import hocRenderYearContent from "./renderYearContent";
import { checkDate, checkIsDate, dateToAD } from "consts";
import ReactInputMask from "react-input-mask";
import classNames from "classnames";
import { FormVerify } from "consts";
import { type Placement } from "@floating-ui/react";

export interface ReactDatePickerProps<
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
  showYearPicker?: boolean;
  showMonthYearPicker?: boolean;
  onlyMonth?: boolean;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  show?: boolean;
  holidays?: { date: string; holidayName: string }[];
  onDateChange?: (date: Date | null) => void;
  onDateMonthChange?: (date: Date | null) => void;
  date?: Date | null;
  fixed?: boolean;
  popperPlacement?: Placement;
  disabledKeyboardNavigation?: boolean;
}

const ReactDatePicker = <
  TFieldValues extends FieldValues,
  TFieldPath extends FieldPath<TFieldValues>
>(
  props: ReactDatePickerProps<TFieldValues, TFieldPath>
) => {
  const {
    control,
    name,
    required,
    disabled,
    rules = required ? FormVerify.required : undefined,
    error,
    errorText = "請填寫這個欄位",
    showYearPicker,
    showMonthYearPicker,
    onlyMonth,
    placeholder = showYearPicker
      ? "yyy年"
      : onlyMonth
      ? "mm月"
      : showMonthYearPicker
      ? "yyy年mm月"
      : "yyy年mm月dd日",
    style,
    className,
    show,
    holidays,
    onDateChange,
    onDateMonthChange,
    date,
    fixed = false,
    popperPlacement,
  } = props;

  const initSetting = {
    locale: zhTW,
    dateFormat: "yyyy/MM/dd",
  };

  const [open, setOpen] = useState(false);
  const yearsRef = useRef<number[]>([]);
  const divRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef(null);
  const inputRef2 = useRef<HTMLInputElement | null>(null);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomInput = forwardRef((props: any, ref) => {
    const { value, onChange } = props;
    const text = value as string;
    let string = value;
    const isDate = checkDate(text);
    if (isDate) {
      const arr = text.split("/");
      const decrease = Number(arr[0]) > 1911 ? 1911 : 0;
      if (arr[0])
        if (text !== "" && arr.length !== 0) {
          string = `${Number(arr[0]) - decrease}年${arr[1]}月${arr[2]}日`;
          if (showYearPicker) {
            string = `${Number(arr[0]) - decrease}年`;
          } else if (onlyMonth) {
            string = `${arr[1]}月`;
          } else if (showMonthYearPicker) {
            string = `${Number(arr[0]) - decrease}年${arr[1]}月`;
          } else {
            string = `${Number(arr[0]) - decrease}年${arr[1]}月${arr[2]}日`;
          }
        }
    }

    return (
      <ReactInputMask
        {...props}
        inputRef={(ele) => {
          if (typeof ref === "function") {
            ref(ele);
            inputRef2.current = ele;
          }
        }}
        mask={
          showYearPicker
            ? "999"
            : onlyMonth
            ? "99"
            : showMonthYearPicker
            ? "999/99"
            : "999/99/99"
        }
        value={string}
        onChange={(e) => {
          onChange(e);
        }}
      />
    );
  });

  const handleYears = (year?: number) => {
    if (year) {
      if (yearsRef.current.length <= 12) {
        yearsRef.current.push(year);
      }
    }
  };

  useEffect(() => {
    if (open) {
      const div = divRef.current as HTMLDivElement;
      if (div) {
        const { x, y } = div.getBoundingClientRect();
        const reactDatepickerPopper = div.querySelector(
          ".react-datepicker-popper"
        ) as HTMLElement;
        if (reactDatepickerPopper) {
          setTimeout(() => {
            reactDatepickerPopper.style.opacity = "1";
            reactDatepickerPopper.style.transform = `translate(${x}px, ${
              y - 250
            }px)`; // 250是datepicker的高度
          }, 10);
        }
      }
    }
  }, [open && fixed]);

  return (
    <>
      {control ? (
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field }) => {
            const { onChange: fieldChange, value } = field;
            return (
              <div
                className={classNames(
                  "form-group datepickerWrap",
                  !fixed ? "datepicker-absolute" : "datepicker-fixed",
                  className,
                  error ? "has-error" : ""
                )}
                style={style}
                onClick={(e) => {
                  divRef.current = e.currentTarget;
                }}
              >
                <div className="i-date">
                  <DatePicker
                    open={show ?? open}
                    ref={inputRef}
                    className="form-control datepicker"
                    selected={value}
                    onInputClick={() => {
                      inputRef2.current?.focus();
                      setOpen(true);
                    }}
                    disabled={disabled}
                    onChangeRaw={(e) => {
                      const event =
                        e as unknown as React.ChangeEvent<HTMLInputElement>;
                      const value = event?.target?.value;
                      if (!value) return;
                      // check for empty date 年月日格式
                      if (
                        value === "___/__/__" ||
                        value === "___/__" ||
                        value === "___"
                      ) {
                        fieldChange(null);
                        setOpen(false);
                        setTimeout(() => {
                          setOpen(true);
                        }, 10);
                        setTimeout(() => {
                          inputRef2.current?.focus();
                        }, 100);
                      }
                      const str = dateToAD(
                        value,
                        showYearPicker
                          ? "year"
                          : showMonthYearPicker
                          ? "yearMonth"
                          : undefined
                      );
                      if (checkDate(str) && checkIsDate(str)) {
                        fieldChange(new Date(str));
                        setOpen(false);
                        setTimeout(() => {
                          setOpen(true);
                        }, 10);
                        setTimeout(() => {
                          inputRef2.current?.focus();
                        }, 100);
                      }
                    }}
                    onChange={(e) => {
                      if (disabled) return;
                      fieldChange(e);
                      if (onDateChange) onDateChange(e as Date);
                    }}
                    onClickOutside={() => setOpen(false)}
                    placeholderText={placeholder}
                    customInput={<CustomInput />}
                    calendarClassName="datepicker datepicker-dropdown dropdown-menu datepicker-orient-left datepicker-orient-bottomr"
                    renderCustomHeader={(props) =>
                      !onlyMonth ? (
                        <CustomHeader
                          {...props}
                          showYearPicker={showYearPicker}
                          showMonthYearPicker={showMonthYearPicker}
                          onDateMonthChange={onDateMonthChange}
                        />
                      ) : (
                        <></>
                      )
                    }
                    renderYearContent={hocRenderYearContent(handleYears)}
                    showYearPicker={showYearPicker}
                    renderMonthContent={renderMonthContent}
                    showMonthYearPicker={showMonthYearPicker}
                    holidays={holidays}
                    disabledKeyboardNavigation
                    popperPlacement={popperPlacement}
                    {...initSetting}
                  />
                </div>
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
        <div
          className={classNames(
            "form-group datepickerWrap",
            !fixed ? "datepicker-absolute" : "datepicker-fixed",
            className,
            error ? "has-error" : ""
          )}
          style={style}
          onClick={(e) => {
            divRef.current = e.currentTarget;
          }}
        >
          <div className="i-date">
            <DatePicker
              open={show ?? open}
              ref={inputRef}
              className="form-control"
              selected={date}
              onInputClick={() => {
                inputRef2.current?.focus();
                setOpen(true);
              }}
              disabled={disabled}
              onChangeRaw={(e) => {
                const event =
                  e as unknown as React.ChangeEvent<HTMLInputElement>;
                const value = event?.target?.value;
                if (!value) return;
                if (
                  value === "___/__/__" ||
                  value === "___/__" ||
                  value === "___"
                ) {
                  if (onDateChange) onDateChange(null);
                  setOpen(false);
                  setTimeout(() => {
                    setOpen(true);
                  }, 10);
                  setTimeout(() => {
                    inputRef2.current?.focus();
                  }, 100);
                }
                const str = dateToAD(
                  value,
                  showYearPicker
                    ? "year"
                    : showMonthYearPicker
                    ? "yearMonth"
                    : undefined
                );
                if (checkDate(str) && checkIsDate(str)) {
                  if (onDateChange) {
                    onDateChange(new Date(str));
                  }
                  setOpen(false);
                  setTimeout(() => {
                    setOpen(true);
                  }, 10);
                  setTimeout(() => {
                    inputRef2.current?.focus();
                  }, 100);
                }
              }}
              onChange={(e) => {
                if (disabled) return;
                if (onDateChange) onDateChange(e as Date);
              }}
              onClickOutside={() => {
                setOpen(false);
              }}
              placeholderText={placeholder}
              customInput={<CustomInput />}
              calendarClassName="datepicker datepicker-dropdown dropdown-menu datepicker-orient-left datepicker-orient-bottomr"
              renderCustomHeader={(props) =>
                !onlyMonth ? (
                  <CustomHeader
                    {...props}
                    showYearPicker={showYearPicker}
                    showMonthYearPicker={showMonthYearPicker}
                    onDateMonthChange={onDateMonthChange}
                  />
                ) : (
                  <></>
                )
              }
              renderYearContent={hocRenderYearContent(handleYears)}
              showYearPicker={showYearPicker}
              renderMonthContent={renderMonthContent}
              showMonthYearPicker={showMonthYearPicker}
              holidays={holidays}
              disabledKeyboardNavigation
              popperPlacement={popperPlacement}
              {...initSetting}
            />
          </div>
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

export default ReactDatePicker;
