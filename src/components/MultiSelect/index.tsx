import { useEffect, useState } from "react";
import classNames from "classnames";
import { Ioption } from "api/common";

export interface MultiSelectProps {
  title: string;
  leftTitle: string;
  rightTitle: string;
  options: Ioption[];
  groupIds: string[];
  className?: string;
  containerStyle?: React.CSSProperties;
  onSelect: (data: Ioption[]) => void;
}

const MultiSelect = (props: MultiSelectProps) => {
  const {
    title,
    leftTitle,
    rightTitle,
    options,
    groupIds,
    className,
    containerStyle,
    onSelect,
  } = props;
  const [options1, setOption1] = useState(options);
  const [options2, setOption2] = useState<Ioption[]>([]);

  const [ulId, setUlId] = useState("0");
  const [liId, setLiId] = useState("0");

  const handleUlClick =
    (id: string) => (e: React.MouseEvent<HTMLUListElement, MouseEvent>) => {
      e.stopPropagation();
      setUlId(id);
    };

  const ulFocus = (id: string) => {
    return ulId === id ? "ms-focus" : "";
  };

  const handleLIMouseEnter = (id: string) => () => {
    setLiId(id);
  };

  const liHover = (id: string) => {
    return liId === id ? "ms-hover" : "";
  };

  const handleLeftLiClick = (id: string) => () => {
    const data = options1.filter((item) => item.value !== id);
    setOption1(data);
    const data2 = options1.filter((item) => item.value === id);
    const newData = [...options2, ...data2];
    setOption2(newData);
    onSelect(newData);
  };

  const handleRightLiClick = (id: string) => () => {
    const data = options2.filter((item) => item.value !== id);
    setOption2(data);
    const data2 = options2.filter((item) => item.value === id);
    const newData = [...options1, ...data2];
    setOption1(newData);
    onSelect(data);
  };

  useEffect(() => {
    if (options) {
      const data = options.filter((item) => !groupIds.includes(item.value));
      setOption1(data);

      const data2 = options.filter((item) => groupIds.includes(item.value));
      setOption2(data2);
    }
  }, [options, groupIds]);

  return (
    <div className={className ? className : "col-12 col-lg-6"}>
      <div className="tb-single-rwd">
        <div className="td">
          {title !== "" && <h2 className="table-tit">{title}</h2>}
          <div className="form-group">
            <div className="d-flex justify-content-center multiple_cot m-1">
              <div className="d-inline-block">
                <div className="d-flex justify-content-evenly multiple_tit">
                  <p>{leftTitle}</p>
                  <p>{rightTitle}</p>
                </div>

                <div
                  className="ms-container"
                  id="ms-my_multi_select1"
                  style={containerStyle}
                >
                  <div className="ms-selectable">
                    <ul
                      className={classNames("ms-list", ulFocus("1"))}
                      tabIndex={-1}
                      onClick={handleUlClick("1")}
                      onBlur={() => setUlId("0")}
                    >
                      {options1.map((item, i) => {
                        const id = `1-${i + 1}`;
                        return (
                          <li
                            key={item.value}
                            className={classNames(
                              "ms-elem-selectable",
                              liHover(id)
                            )}
                            onMouseEnter={handleLIMouseEnter(id)}
                            onMouseLeave={() => setLiId("0")}
                            onClick={handleLeftLiClick(String(item.value))}
                          >
                            <span>{item.label}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div className="ms-selection">
                    <ul
                      className={classNames("ms-list", ulFocus("2"))}
                      tabIndex={-1}
                      onClick={handleUlClick("2")}
                      onBlur={() => setUlId("0")}
                    >
                      {options2.map((item, i) => {
                        const id = `2-${i + 1}`;
                        return (
                          <li
                            key={item.value}
                            className={classNames(
                              "ms-elem-selection",
                              liHover(id)
                            )}
                            onMouseEnter={handleLIMouseEnter(id)}
                            onMouseLeave={() => setLiId("0")}
                            onClick={handleRightLiClick(String(item.value))}
                          >
                            <span>{item.label}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultiSelect;
