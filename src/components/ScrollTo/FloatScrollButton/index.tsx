import { FloatScrollButtonProps } from "./type";

const FloatScrollButton = (props: FloatScrollButtonProps): JSX.Element => {
  const { scrollTo } = props;
  const handleClick = () => {
    scrollTo();
  };

  return (
    <div
      data-testid="scrollTo-icon"
      id="topcontrol"
      className="topcontrol show"
      onClick={handleClick}
    >
      <i className="icon-angle-up"></i>
    </div>
  );
};

export default FloatScrollButton;
