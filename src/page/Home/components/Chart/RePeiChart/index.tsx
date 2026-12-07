import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import styled from "styled-components";

interface RePeiChartProps {
  data: {
    name: string;
    value: number;
  }[];
  colors: string[];
}
const RePeiChart = (props: RePeiChartProps) => {
  const { data, colors } = props;

  return (
    <Style>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart width={250} height={250}>
          <Pie
            // 資料由 API 非同步載入：以資料內容當 key，資料到位時重新掛載以觸發動畫（避免正式版圓餅空白）
            key={data.map((d) => `${d.name}:${d.value}`).join("|")}
            data={data}
            innerRadius={58}
            paddingAngle={1}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={100}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>
          <Legend iconSize={12} wrapperStyle={{ fontSize: 12 }} />
          <Tooltip
            formatter={(value, name) => {
              return [value + "%", name];
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </Style>
  );
};

export default RePeiChart;

const Style = styled.div`
  display: contents;
  .recharts-legend-item-text {
    color: #000 !important;
  }
`;
