const FooterCopyRight = () => {
  const dateYear = new Date().getFullYear();
  const copyRightText = `${dateYear} © 李友逸 作品集 Demo · 所有資料皆為虛構`;
  return (
    <footer className="footer login-ft">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-12 text-center">{copyRightText}</div>
        </div>
      </div>
    </footer>
  );
};
export default FooterCopyRight;
