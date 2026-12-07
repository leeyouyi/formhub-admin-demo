/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactNode } from "react";
import { PageEnent, PaginatorProps } from "./Paginator";

type Node = ReactNode | any;

export interface TableProps<T>
  extends React.DetailedHTMLProps<
    React.TableHTMLAttributes<HTMLTableElement>,
    HTMLTableElement
  > {
  columns: column[];
  data: T[];
  renderCell?: (params: TableRendeCell<any>) => Node;
  renderHeader?: (columns: Array<column>) => Node;
  onRowClick?: (row: T, rowIndex: number, col: column) => () => void;
  detail?: (props: DetailComponentProps<any>) => Node;
  hideHeader?: boolean;
  paginator?: boolean;
  paginatorData?: PaginatorProps;
  Nobg?: boolean;
  pageSize?: number;
  pageNumber?: number;
  totalPages?: number;
  totalElements?: number;
  onPageChange?: (evnet: PageEnent) => void;
  onSelected?: (row: T, checked: boolean) => void;
  onAllSelected?: (checked: boolean) => void;
  allSelected?: boolean;
}

export interface column {
  title: Node;
  field: string;
  width?: string;
  headerClassName?: string;
  className?: string;
}

export interface TableRendeCell<T> {
  row: T;
  field: string;
  rowIndex: number;
}
export interface DetailComponentProps<T> {
  rowDetail: T;
  rowIndex: number;
  renderCell?: (params: TableRendeCell<T>) => Node;
}

export interface InewtableColumn {
  cols: Icol[];
}

export interface Icol {
  /** 是否要顯示排序功能 */
  sort?: boolean;
  rowSpan?: number;
  colSpan?: number;
  /** 要呈現的內容 */
  title: string;
  field: string;
}
