import { APP_NAME, IS_TEST_MODE } from "config";

const Logo = () => {
  return (
    <div className="auth-logo d-flex justify-content-center mb-3">
      <a className="">
        <div className="logobox">
          <img src="images/logo.svg" className="img-fluid" alt="FormHub" />
        </div>
        <span>{`${APP_NAME}${IS_TEST_MODE ? "(測試)" : ""}`}</span>
      </a>
    </div>
  );
};

export default Logo;
