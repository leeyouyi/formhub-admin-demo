import GridForm from "components/GridForm";
import { GridRow } from "components/GridForm/init";
import Title from "components/Title";
import { ReactNode, useState } from "react";

import {
  Accordion as BsAccordion,
  AccordionProps as BsAccordionProps,
} from "react-bootstrap";
import { AccordionEventKey } from "react-bootstrap/esm/AccordionContext";

export interface AccordionItemProps {
  eventKey: string;
  header: string;
  body: GridRow[];
  footer: ReactNode;
}

export interface AccordionFormProps extends BsAccordionProps {
  data: AccordionItemProps[];
  defaultActiveKey?: string;
}

const AccordionForm = (props: AccordionFormProps) => {
  const { data } = props;
  const eventkeys = data.map((item) => item.eventKey);
  const [keys, setKeys] = useState<string[]>(eventkeys);

  const handleSelect = (eventKey: AccordionEventKey) => {
    if (keys.includes(eventKey as string)) {
      setKeys(keys.filter((key) => key !== eventKey));
    } else {
      setKeys([...keys, eventKey as string]);
    }
  };

  return (
    <div className="rim">
      <div className="edit-form" style={{ overflow: "hidden" }}>
        <BsAccordion
          defaultActiveKey={eventkeys}
          activeKey={keys}
          className="accordion-flush"
          onSelect={handleSelect}
        >
          {data.map((item, index) => (
            <BsAccordion.Item key={index} eventKey={item.eventKey}>
              <BsAccordion.Header>{item.header}</BsAccordion.Header>

              <BsAccordion.Body>
                <>
                  <Title text={item.header} />
                  <GridForm rows={item.body} />
                  {item.footer}
                </>
              </BsAccordion.Body>
            </BsAccordion.Item>
          ))}
        </BsAccordion>
      </div>
    </div>
  );
};

export default AccordionForm;
