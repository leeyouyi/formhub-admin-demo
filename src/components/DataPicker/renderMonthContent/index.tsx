const renderMonthContent = (
  _: number,
  shortMonthText: string,
  fullMonthText: string,
  day: Date
) => {
  const fullYear = new Date(day).getFullYear() - 1911;
  const tooltipText = `民國${fullYear}年${fullMonthText}`;

  return <span title={tooltipText}>{shortMonthText}</span>;
};

export default renderMonthContent;
