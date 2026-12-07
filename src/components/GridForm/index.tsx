import { Fragment } from "react";
import { GridFormProps } from "./init";

const GridForm = (props: GridFormProps) => {
  const { rows, children } = props;
  return (
    <div
      className="rim"
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      <div className="edit-form">
        {rows.map((row, rowIndex) => {
          const anyShow = row.fields.some((v) => {
            const { show = true } = v;
            return show;
          });
          return (
            <div
              className="tb-single-rwd"
              key={"row.fields" + rowIndex}
              hidden={!anyShow}
            >
              {row.fields.map((col, i) => {
                const { title, required, child, show = true } = col;
                return (
                  <Fragment
                    key={typeof title === "string" ? title : "title" + i}
                  >
                    <div
                      className={"td hd"}
                      style={{
                        ...col.hdStyle,
                        background: title === "" ? "none" : "",
                        border: title === "" ? 0 : "",
                      }}
                      hidden={!show}
                    >
                      <span>
                        {required && <span className="star">*</span>}
                        {title}
                      </span>
                    </div>
                    <div className="td" style={col.tdStyle} hidden={!show}>
                      {child}
                    </div>
                  </Fragment>
                );
              })}
            </div>
          );
        })}
        {children && children}
      </div>
    </div>
  );
};

export default GridForm;
