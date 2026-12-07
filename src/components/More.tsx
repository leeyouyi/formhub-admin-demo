const More = (props: React.HTMLProps<HTMLDivElement>) => {
  return (
    <div className="btn-item float-lg-end mb-1" {...props}>
      <a
        href="javascripy:;"
        className="btn btn-primary rounded-pill waves-effect waves-light"
      >
        更多<i className="icon-angle-right ms-1"></i>
      </a>
    </div>
  );
};

export default More;
