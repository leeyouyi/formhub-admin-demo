type BtnGroupProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;

const BtnGroup = (props: BtnGroupProps) => {
  const { children } = props;
  return <div className="btn-box">{children}</div>;
};

export default BtnGroup;
