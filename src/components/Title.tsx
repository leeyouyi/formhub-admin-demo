import { ReactNode } from "react";

interface TitleProps {
  icon?: string;
  text: string;
  children?: ReactNode;
}

const Title = (props: TitleProps) => {
  const { icon, text, children } = props;
  return (
    <h2 className="table-tit">
      <i className={icon}></i>
      {text}
      {children}
    </h2>
  );
};

export default Title;
