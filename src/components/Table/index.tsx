import classNames from "classnames";
import { TableProps } from "./init";
import { Fragment, ReactNode, useEffect, useState } from "react";
import Paginator, { PageEnent } from "./Paginator";
import Checkbox, { Icheckbox } from "components/Checkbox";

export interface TableExtends {
  id: string | number;
  toggle?: boolean;
  selected?: boolean;
}

const Table = <T extends TableExtends>(props: TableProps<T>) => {
  const {
    columns,
    data,
    renderCell,
    renderHeader,
    onRowClick,
    className,
    detail,
    hideHeader = false,
    paginator = false,
    pageSize,
    pageNumber,
    totalPages,
    totalElements,
    onPageChange,
    onSelected,
    allSelected = false,
    onAllSelected,
    Nobg = false,
    ...other
  } = props;

  const [sortData, setSortData] = useState<T[]>([]);
  const [currentPageSize, setCurrentPageSize] = useState(pageSize ?? 20);
  const [currentPage, setCurrentPageNumber] = useState(pageNumber ?? 0);

  const handleRenderCell = (row: T, field: string): ReactNode => {
    type k = keyof typeof row;
    const col = field as k;
    const rowData = row[col] as ReactNode;
    return rowData;
  };

  const handlePageChange = (event: PageEnent) => {
    const { pageSize, pageNumber } = event;
    setCurrentPageSize(pageSize);
    setCurrentPageNumber(pageNumber);
    const mapData = data.map((item) => item);
    const skip = event.pageSize * event.pageNumber;
    const sort = mapData.splice(skip, mapData.length);
    const take = sort.slice(0, event.pageSize);
    setSortData(take);
  };

  useEffect(() => {
    if (onPageChange) {
      setSortData(data);
      setCurrentPageSize(pageSize as number);
      setCurrentPageNumber(pageNumber as number);
      return;
    }
    if (!data.length) {
      setSortData([]);
      return;
    }
    const mapData = data.map((item) => item);
    const skip = currentPage * currentPageSize;
    const sort = mapData.splice(skip, mapData.length);
    const take = sort.slice(0, currentPageSize);
    setSortData(take);
  }, [data, pageSize, pageNumber, onPageChange]);

  return (
    <div
      className={classNames(!Nobg ? "rim list-index" : "")}
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      <div className="table-responsive">
        <table className={classNames("table tb-multi", className)} {...other}>
          {renderHeader != null
            ? renderHeader(columns)
            : !hideHeader && (
                <thead>
                  <tr>
                    {columns.map((col) => {
                      return (
                        <th
                          style={{
                            width: col.width,
                            paddingLeft:
                              col.field === "selected" ? "0.5rem" : "",
                          }}
                          key={col.field}
                          className={col.headerClassName}
                        >
                          {col.field === "selected" && allSelected ? (
                            <span>
                              <Checkbox
                                className="all_checkbox"
                                label=""
                                onChange={(obj: Icheckbox) => {
                                  if (onAllSelected) {
                                    onAllSelected(obj.checked);
                                  }
                                }}
                              />
                            </span>
                          ) : (
                            col.title
                          )}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
              )}
          <tbody>
            {sortData.map((row, rowIndex) => {
              return (
                <Fragment key={"row" + rowIndex}>
                  <tr>
                    {columns.map((col, colIndex) => (
                      <td
                        data-title={col.title}
                        key={"col.field" + colIndex}
                        className={col.className as string}
                        style={{ width: col.width }}
                        onClick={
                          onRowClick
                            ? onRowClick(row, rowIndex, col)
                            : undefined
                        }
                      >
                        <span>
                          {col.field === "selected" ? (
                            <Checkbox
                              className="all_checkbox"
                              label=""
                              checked={row.selected}
                              onChange={(obj: Icheckbox) => {
                                if (onSelected) {
                                  onSelected(row, obj.checked);
                                }
                              }}
                            />
                          ) : renderCell ? (
                            renderCell({ row, field: col.field, rowIndex })
                          ) : (
                            handleRenderCell(row, col.field)
                          )}
                        </span>
                      </td>
                    ))}
                  </tr>
                  {row.toggle && (
                    <tr>
                      <td></td>
                      <td
                        colSpan={columns.length - 1}
                        className="detailComponent"
                      >
                        <div style={{ display: "flex" }}>
                          <div style={{ flex: "1" }}>
                            {detail &&
                              detail({ rowDetail: row, rowIndex, renderCell })}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
      {(!data || data.length === 0) && (
        <div
          style={{
            textAlign: "center",
            background: "#fff",
            padding: "0.35rem",
          }}
        >
          查無資料
        </div>
      )}
      {paginator && (
        <Paginator
          pageSizes={[20, 30, 50, 100]}
          total={totalElements ?? data?.length ?? 0}
          pageNumber={currentPage}
          pageSize={currentPageSize}
          totalPages={totalPages ?? 0}
          onPageChange={pageSize ? onPageChange : handlePageChange}
        />
      )}
    </div>
  );
};

export default Table;
