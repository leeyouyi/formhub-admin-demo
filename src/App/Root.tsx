import { Loading } from "components/Loading/Loading";
import { Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { indexRouter } from "router/indexRouter";
import { Erouter } from "router/init";
import { selectLoadingCount } from "store/features/loadingCountSlice";
import { useAppSelector } from "store/hooks";

const Root = (): React.JSX.Element => {
  const loadingCount = useAppSelector(selectLoadingCount);
  const navigate = useNavigate();
  const login = localStorage.getItem("isLogin");

  const getApi = async () => {
    if (!login) {
      navigate(Erouter.登入);
    }
  };

  useEffect(() => {
    getApi();
  }, []);

  return (
    <>
      <Loading loading={loadingCount > 0} />

      <Suspense fallback={<Loading loading={true} close />}>
        <Routes>
          {indexRouter.map((v) => (
            <Route key={v.path} path={v.path} element={v.element} />
          ))}
          {/* 沒有 APP_PATH 且之後不符合，導至 Login */}
          <Route path="*" element={<Navigate to={Erouter.登入} />} />
        </Routes>
      </Suspense>
    </>
  );
};

export default Root;
