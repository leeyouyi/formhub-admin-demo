import { selectUserInfo } from "store/features/userInfoSlice";
import { useAppSelector } from "store/hooks";

const IndexTop = () => {
  const userInfo = useAppSelector(selectUserInfo);
  return (
    <div className="index-top-well">
      <div className="wellcome">
        <ul className="inline-block">
          <li>
            <h4 className="title"> {userInfo?.name} 您好！歡迎使用</h4>
            <span>FormHub 表單管理平台</span>
          </li>
        </ul>
        <img
          src="images/index-pic.svg"
          alt=""
          className="main-pic img-fluid"
        />
      </div>
    </div>
  );
};

export default IndexTop;
