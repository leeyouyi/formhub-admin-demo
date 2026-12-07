import { Tab as BsTab, TabProps } from "react-bootstrap";

const Tab = (props: TabProps) => {
  return <BsTab className="nav-bordered mb-2" {...props} />;
};
export default Tab;
