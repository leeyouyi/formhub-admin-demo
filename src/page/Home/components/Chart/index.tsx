import { colors1, colors2, colors3, HomeChartForm } from "./init";
import RePeiChart from "./RePeiChart";
import Title from "components/Title";
import { useEffect } from "react";
import { homeApi } from "api/home";
import { useForm } from "react-hook-form";

const Chart = () => {
  const formReturn = useForm<HomeChartForm>({
    defaultValues: {
      reportStatistic: [],
      bankStatistic: [],
      submissionPercentages: [],
    },
  });
  const { watch, setValue } = formReturn;
  const reportStatistic = watch("reportStatistic");
  const bankStatistic = watch("bankStatistic");
  const submissionPercentages = watch("submissionPercentages");

  const getDashboard = async () => {
    const response = await homeApi.dashboard();
    const { payload } = response.data;
    if (payload) {
      const { reportStatistic, bankStatistic, submissionPercentages } = payload;
      const reportStatisticData = [
        {
          name: `已完成 ${reportStatistic?.passCount ?? " "} 類表單`,
          value: reportStatistic?.passPercentage ?? 0,
        },
        {
          name: `未完成 ${reportStatistic?.notFinishCount ?? " "} 類表單`,
          value: reportStatistic?.notFinishPercentage ?? 0,
        },
      ];
      setValue("reportStatistic", reportStatisticData);

      const bankStatisticData = [
        {
          name: `已提交 ${bankStatistic?.passCount ?? " "} 個部門`,
          value: bankStatistic?.passPercentage ?? 0,
        },
        {
          name: `未提交 ${bankStatistic?.notFinishCount ?? " "} 個部門`,
          value: bankStatistic?.notFinishPercentage ?? 0,
        },
      ];
      setValue("bankStatistic", bankStatisticData);

      const submissionPercentagesData =
        submissionPercentages?.map((item) => ({
          name: item.title,
          value: item.percentage,
        })) ?? [];

      setValue("submissionPercentages", submissionPercentagesData);
    }
  };

  useEffect(() => {
    getDashboard();
  }, []);

  return (
    <>
      <Title icon="icon-chart-pie titicon" text="本月表單提交狀態" />
      <div className="rim list-index list-chart">
        <div className="row col-10">
          <div className="col-12 col-lg-4 mb-2">
            <div style={{ height: "250px" }}>
              <RePeiChart data={reportStatistic} colors={colors1} />
            </div>
          </div>
          <div className="col-12 col-lg-4 mb-2">
            <div style={{ height: "250px" }}>
              <RePeiChart data={bankStatistic} colors={colors2} />
            </div>
          </div>
          <div className="col-12 col-lg-4 mb-2">
            <div style={{ height: "250px" }}>
              <RePeiChart data={submissionPercentages} colors={colors3} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chart;
