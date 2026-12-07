import IndexTop from "./components/IndexTop";
import HomeTitle from "./components/HomeTitle";
import Chart from "./components/Chart";
import { useAppDispatch } from "store/hooks";
import { useEffect } from "react";
import { setCurrentMenu } from "store/features/currentMenuSlice";
import HomeReview from "./components/HomeReview";
import HomeAnnouncements from "./components/HomeAnnouncements";

const Home = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setCurrentMenu("home"));
  }, []);

  return (
    <div className="container-fluid">
      <HomeTitle />
      <IndexTop />
      <Chart />
      <HomeReview />
      <HomeAnnouncements />
    </div>
  );
};

export default Home;
