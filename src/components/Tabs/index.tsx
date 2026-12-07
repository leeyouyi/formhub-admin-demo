import { Tabs as BsTabs, TabsProps as BsTabsProps } from "react-bootstrap";
import styled from "styled-components";

interface TabsProps extends BsTabsProps {
  NoBg?: boolean;
}

const Tabs = (props: TabsProps) => {
  const { NoBg = false, ...other } = props;
  return (
    <Style>
      {NoBg ? (
        <BsTabs {...other} />
      ) : (
        <div className="rim list-index">
          <BsTabs {...other} />
        </div>
      )}
    </Style>
  );
};

export default Tabs;

const Style = styled.div`
  .nav-tabs {
    border-bottom: 2px solid rgba(152, 166, 173, 0.2) !important;
    margin-bottom: 0.75rem !important;
    li button {
      border: 0 !important;
      color: #6c757d;
      font-weight: 500;
      padding: 10px 20px;
      display: inline-block;
      width: 100%;
    }
    li button.active {
      border-bottom: 2px solid #1e5c9f !important;
    }
    li button:hover {
      color: #17487c;
    }
  }
`;
