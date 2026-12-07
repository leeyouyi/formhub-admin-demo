import { useEffect, useState } from "react";
import {
  findItemCheck,
  findItemToggle,
  IGroupData,
  mapChildren,
} from "../init";
import { DetailTreeProps, ErowDetail } from "./init";

const DetailTree = (props: DetailTreeProps) => {
  const { formReturn, onChecked } = props;
  const { watch, setValue } = formReturn;
  const rowDetail = watch("rowDetail");
  const payload = watch("payload");
  const manageTypeOptions = payload?.manageTypeOptions;
  const [data, setData] = useState<IGroupData[]>([]);

  const hanldeToggle =
    (id: string) => (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
      event.stopPropagation();
      const newData = data.map((item) => {
        return findItemToggle(item, id);
      });
      setData(newData);
    };

  const hanldeClick = (id: string, click: boolean, parent: string) => () => {
    const newData = data.map((item) => {
      return findItemCheck(item, id, click, parent);
    });
    setData(newData);
    onChecked(newData);
  };

  const renderTree = (list: IGroupData[]) => {
    return list.map((child) => {
      return (
        <li key={child.id + child.name}>
          {child.children.length > 0 && (
            <i
              className={child.toggle ? "fa fa-minus" : "fa fa-plus"}
              onClick={hanldeToggle(child.id)}
              style={{ paddingRight: "8px" }}
            ></i>
          )}
          <label
            style={{
              backgroundColor: "white",
              color: "black",
              cursor: "pointer",
            }}
          >
            <input
              id="tree-1"
              data-id="tree-1"
              className={child.status === "M" ? "indeterminate" : ""}
              checked={child.click}
              onChange={hanldeClick(child.id, child.click, child.parentId)}
              type="checkbox"
            />
            <span>{child.name}</span>
          </label>
          {child.children.length > 0 && (
            <ul style={{ display: child.toggle ? "block" : "none" }}>
              {renderTree(child.children)}
            </ul>
          )}
        </li>
      );
    });
  };

  useEffect(() => {
    if (rowDetail) {
      const authorizationIds = rowDetail[ErowDetail.authorizationIds];
      const data = rowDetail[ErowDetail.groupTrees].map((item) => {
        const children: IGroupData[] = mapChildren(item.children, item.id);
        return {
          ...item,
          toggle: true,
          click: item.status === "Y" || item.status === "M",
          children,
        };
      });
      setData(data);
      const mapMaster = {
        manageType: manageTypeOptions[0].value,
        name: rowDetail[ErowDetail.name],
        authorizationIds: authorizationIds,
      };
      setValue("master", mapMaster);
    }
  }, [rowDetail]);

  return (
    <div className="rim" id="collapse-tree-2">
      <div className="for-treeview">
        <ul id="treeview-2" className="hummingbird-base">
          {renderTree(data)}
        </ul>
      </div>
    </div>
  );
};

export default DetailTree;
