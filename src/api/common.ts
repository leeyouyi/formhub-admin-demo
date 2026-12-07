export const formDataHeader = {
  headers: {
    "Content-Type": "multipart/form-data",
  },
};

export interface Ioption {
  label: string;
  value: string;
}
export interface IResponse<T> {
  code: string;
  msg: string;
  payload: T;
}

export interface IRequestList {
  pageNumber?: number;
  pageSize?: number;
  totalElements?: number;
  totalPages?: number;
}

export interface IpayloadList<T> {
  number: number;
  size: number;
  totalPages: number;
  totalElements: number;
  empty: boolean;
  first: boolean;
  last: boolean;
  content: T[];
}

export type ItablePage = Omit<IpayloadList<null>, "content">;

export const initTablePage: IRequestList = {
  pageNumber: 0,
  pageSize: 20,
  totalPages: 0,
  totalElements: 0,
};

export const initQueryPage = {
  pageNumber: 0,
  pageSize: 20,
};
