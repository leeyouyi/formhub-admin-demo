export const data1 = [
  {
    name: "已完成5類",
    value: 25,
  },
  {
    name: "應完成18類",
    value: 75,
  },
];
export const colors1 = ["#2f6fed", "#d5def5"];

export const data2 = [
  {
    name: "已提交部門",
    value: 30,
  },
  {
    name: "應提交部門",
    value: 70,
  },
];
export const colors2 = ["#16a394", "#cfeee9"];

export const data3 = [
  {
    name: "年度退回次數",
    value: 5,
  },
  {
    name: "年度提交次數",
    value: 95,
  },
];
export const colors3 = ["#f0a33a", "#7a5af8", "#16a394", "#2f6fed"];

export interface Dashboard {
  name: string;
  value: number;
}

export interface HomeChartForm {
  reportStatistic: Dashboard[];
  bankStatistic: Dashboard[];
  submissionPercentages: Dashboard[];
}
