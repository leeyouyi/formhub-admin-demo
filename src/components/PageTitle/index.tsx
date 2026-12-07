import Breadcrumb from "components/Breadcrumb";

interface PageTitleProps {
  title: string;
}

const PageTitle = (props: PageTitleProps) => {
  const { title } = props;
  return (
    <div className="row">
      <div className="col-12">
        <div className="page-title-box page-title-box-alt">
          <h4 className="page-title">{title}</h4>
          <Breadcrumb />
        </div>
      </div>
    </div>
  );
};

export default PageTitle;
