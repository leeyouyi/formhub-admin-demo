const hocRenderYearContent = (setYears: (year?: number) => void) => {
  let num = 0;
  const renderYearContent = (year: number) => {
    const _year = year - 1911;
    if (_year > num) {
      num = _year;
    }
    setYears(num);
    const tooltipText = `民國${_year}年`;
    return <span title={tooltipText}>{_year}</span>;
  };
  return renderYearContent;
};

export default hocRenderYearContent;
