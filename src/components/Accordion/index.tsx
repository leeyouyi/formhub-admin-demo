import { ReactNode } from "react";
import {
  Accordion as BsAccordion,
  AccordionProps as BsAccordionProps,
} from "react-bootstrap";

export interface AccordionItemProps {
  eventKey: string;
  header: string;
  body: ReactNode;
}

export interface AccordionProps extends BsAccordionProps {
  data: AccordionItemProps[];
  defaultActiveKey?: string;
}

const Accordion = (props: AccordionProps) => {
  const { data, defaultActiveKey = data?.[0]?.eventKey } = props;
  return (
    <>
      <BsAccordion defaultActiveKey={defaultActiveKey}>
        {data.map((item) => (
          <BsAccordion.Item eventKey={item.eventKey}>
            <BsAccordion.Header>{item.header}</BsAccordion.Header>
            <BsAccordion.Body>{item.body}</BsAccordion.Body>
          </BsAccordion.Item>
        ))}
      </BsAccordion>
    </>
  );
};

export default Accordion;
