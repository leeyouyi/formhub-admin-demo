import { ReactDatePickerCustomHeaderProps } from "react-datepicker";

const monthsArr = [
  "一月",
  "二月",
  "三月",
  "四月",
  "五月",
  "六月",
  "七月",
  "八月",
  "九月",
  "十月",
  "十一月",
  "十二月",
];

interface CustomHeaderProps extends ReactDatePickerCustomHeaderProps {
  showYearPicker?: boolean;
  showMonthYearPicker?: boolean;
  onlyMonth?: boolean;
  onDateMonthChange?: (date: Date | null) => void;
}

const CustomHeader = (props: CustomHeaderProps) => {
  const {
    date,
    showYearPicker,
    showMonthYearPicker,
    increaseYear,
    decreaseYear,
    increaseMonth,
    decreaseMonth,
    onDateMonthChange,
  } = props;

  const year = date.getFullYear() - 1911;
  const month = date.getMonth();

  const getMonthString = (month: number) => {
    const text = monthsArr.find((_, i) => i === month);
    return text;
  };

  const monthString = getMonthString(month);

  const handlePrev = () => {
    if (showYearPicker) {
      decreaseYear();
    } else if (showMonthYearPicker) {
      decreaseYear();
    } else {
      decreaseMonth();
      if (onDateMonthChange) {
        onDateMonthChange(date);
      }
    }
  };
  const handleNext = () => {
    if (showYearPicker) {
      increaseYear();
    } else if (showMonthYearPicker) {
      increaseYear();
    } else {
      increaseMonth();
      if (onDateMonthChange) {
        onDateMonthChange(date);
      }
    }
  };

  return (
    <table className="table table-condensed">
      <thead>
        <tr>
          <th className="prev" onClick={handlePrev}>
            «
          </th>
          <th colSpan={5} className="datepicker-switch">
            {showYearPicker
              ? `民國 ${year}年`
              : `民國 ${year}年 ${monthString} `}
          </th>
          <th className="next" onClick={handleNext}>
            »
          </th>
        </tr>
      </thead>
    </table>
  );
};

export default CustomHeader;
