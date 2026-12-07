import { useEffect, useState } from "react";

export interface PageEnent {
  pageSize: number;
  pageNumber: number;
}
export interface PaginatorProps {
  pageSizes: number[];
  total: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  onPageChange?: (enent: PageEnent) => void;
}

const Paginator = (props: PaginatorProps) => {
  const {
    total,
    pageSizes,
    pageSize,
    pageNumber,
    onPageChange,
    totalPages: _totalPages,
  } = props;
  const [take, setTake] = useState(pageSize);
  const [currentPage, setCurrentPage] = useState(pageNumber);
  const totalPages =
    _totalPages !== 0 ? _totalPages : take !== 0 ? Math.ceil(total / take) : 0;
  const sizeArray = totalPages
    ? new Array(totalPages).fill(total).map((_, index) => index + 1)
    : [];

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const num = Number(e.target.value);
    setCurrentPage(num);
    if (onPageChange) {
      onPageChange({
        pageSize: take,
        pageNumber: num,
      });
    }
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const currentTake = Number(e.target.value);
    setTake(currentTake);
    setCurrentPage(0);
    if (onPageChange) {
      onPageChange({
        pageSize: currentTake,
        pageNumber: 0,
      });
    }
  };

  const handleClick =
    (type: number) => (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      let num = currentPage;
      switch (type) {
        case 0:
          num = 0;
          break;
        case -1:
          num = num - 1 < 0 ? 0 : num - 1;
          break;
        case 1:
          num = num + 1 === totalPages ? totalPages - 1 : num + 1;
          break;
        case totalPages:
          num = totalPages - 1;
          break;
      }
      setCurrentPage(num);
      if (onPageChange) {
        onPageChange({
          // skip: num * pageSize,
          pageSize: take,
          pageNumber: num,
        });
      }
    };

  useEffect(() => {
    setCurrentPage(pageNumber);
  }, [pageNumber]);

  useEffect(() => {
    setTake(pageSize);
  }, [pageSize]);

  return (
    <div className="paginator div-tb d-flex justify-content-center">
      <div className="rl_bt">
        <div className="btn-group">
          <button
            className="btn btn-sm"
            onClick={handleClick(0)}
            disabled={total === 0}
          >
            <i className="icon-angles-left"></i>
          </button>
          <button
            className="btn btn-sm"
            onClick={handleClick(-1)}
            disabled={total === 0}
          >
            <i className="icon-angle-left"></i>
          </button>
        </div>
      </div>

      <div className="ct_bt">
        <span className="d-none d-lg-inline-block">第</span>
        <select
          onChange={handleChange}
          value={currentPage}
          disabled={total === 0}
        >
          {sizeArray.map((item, index) => (
            <option key={item} value={index}>
              {item}
            </option>
          ))}
        </select>

        <span className="d-none d-lg-inline-block">/ </span>
        <span className="p-info d-none d-lg-inline-block">{totalPages}</span>
        <span className="d-none d-lg-inline-block">頁，每頁</span>
        <select
          className="d-none d-lg-inline-block"
          data-width="60px"
          onChange={handleSelectChange}
          value={take}
          disabled={total === 0}
        >
          {typeof pageSizes === "object" &&
            pageSizes.map((item: number) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
        </select>
        <span className="d-none d-lg-inline-block"> 筆 ，共{total}筆</span>
      </div>

      <div className="rl_bt">
        <div className="btn-group">
          <button
            className="btn btn-sm"
            onClick={handleClick(1)}
            disabled={total === 0}
          >
            <i className="icon-angle-right"></i>
          </button>
          <button
            className="btn btn-sm"
            onClick={handleClick(totalPages)}
            disabled={total === 0}
          >
            <i className="icon-angles-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Paginator;
