import GridForm from "components/GridForm";
import { RowDetailProps } from "./init";

const RowDetail = (props: RowDetailProps) => {
  const { rowData } = props;
  const rows = [
    {
      fields: [
        {
          title: "密碼最短字元長度限制(含以上)",
          child: rowData.secretMinLength,
        },
        {
          title: "密碼使用期限(天)",
          child: rowData.secretValidDays,
        },
      ],
    },
    {
      fields: [
        {
          title: "密碼啟用輸入英數字混合",
          child: rowData.enableAlphanumeric,
        },
        {
          title: "密碼啟用輸入英文大小寫",
          child: rowData.enableCaseSensitive,
        },
      ],
    },
    {
      fields: [
        {
          title: "密碼變更最短天數限制",
          child: rowData.secretMinChangeDays,
        },
        {
          title: "密碼啟用輸入特殊字元條件",
          child: rowData.enableSpecialChar,
        },
      ],
    },
    {
      fields: [
        {
          title: "帳號鎖定閥值(不得超過(含)",
          child: rowData.accountLockThreshold,
        },
        {
          title: "重複密碼限制",
          child: rowData.secretReuseLimit,
        },
      ],
    },
    {
      fields: [
        {
          title: "最後異動人員",
          child: rowData.lastModifiedUser,
        },
        {
          title: "最後異動時間",
          child: rowData.lastModifiedAt,
        },
      ],
    },
  ];

  return (
    <>
      <GridForm rows={rows} />
    </>
  );
};

export default RowDetail;
