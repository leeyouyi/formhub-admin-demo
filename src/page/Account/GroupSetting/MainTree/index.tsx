import classNames from "classnames";
import { useEffect, useState } from "react";
import { MainTreeProps } from "./init";
import {
  clickToFlase,
  findItemClick,
  findItemToggle,
  IGroupData,
  mapChildren,
} from "../init";
import { groupSettingApi } from "api/account/groupSetting";
import { GroupSettingOneReq } from "api/account/groupSetting/type";
import { useInitMaster } from "../QuerySection/init";
import { setRtnMsg } from "store/features/rtnMsgSlice";
import { useAppDispatch } from "store/hooks";

const MainTree = (props: MainTreeProps) => {
  const { formReturn } = props;
  const { watch, setValue } = formReturn;
  const payload = watch("payload");
  const groupTree = payload?.groupTree;
  const [data, setData] = useState<IGroupData[]>([]);
  const dispatch = useAppDispatch();
  const initMaster = useInitMaster();

  const hanldeToggle =
    (id: string) => (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
      event.stopPropagation();
      const newData = data.map((item) => {
        return findItemToggle(item, id);
      });
      setData(newData);
    };

  const hanldeClick =
    (id: string) => (event: React.MouseEvent<HTMLElement, MouseEvent>) => {
      event.stopPropagation();
      const mapData = data.map((item) => {
        return clickToFlase(item);
      });
      const newData = mapData.map((item) => {
        return findItemClick(item, id);
      });
      setData(newData);
      getOneGroup({ id });
    };

  const hanldeAddClick =
    (child: IGroupData) =>
    async (event: React.MouseEvent<HTMLElement, MouseEvent>) => {
      event.stopPropagation();
      const { id } = child;
      const req = {
        parentId: id.toString(),
        depth: 0,
        sortSeq: 0,
      };
      const response = await groupSettingApi.addGroup(req);
      const { msg, code } = response.data;
      if (msg) {
        dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
      }
      getApi();
    };

  const hanldeDeleteClick =
    (child: IGroupData) =>
    async (event: React.MouseEvent<HTMLElement, MouseEvent>) => {
      event.stopPropagation();
      const { id } = child;
      const req = {
        id: id.toString(),
      };
      const response = await groupSettingApi.deleteGroup(req);
      const { msg, code } = response.data;
      if (msg) {
        dispatch(setRtnMsg({ show: true, msg, isError: code !== "200" }));
        getApi();
      }
    };

  const getOneGroup = async (req: GroupSettingOneReq) => {
    const response = await groupSettingApi.getOneGroup(req);
    const { payload } = response.data;
    setValue("showRight", true);
    if (payload) {
      setValue("rowDetail", payload);
      setValue("master", initMaster);
    }
  };

  const getApi = async () => {
    const response = await groupSettingApi.preload();
    const { payload } = response.data;
    if (payload) {
      setValue("payload", payload);
    }
  };

  useEffect(() => {
    getApi();
  }, []);

  useEffect(() => {
    if (groupTree) {
      const data = [groupTree].map((item) => {
        const children: IGroupData[] = mapChildren(item.children);
        return {
          ...item,
          toggle: true,
          click: false,
          children,
        };
      });
      setData(data);
    }
  }, [groupTree]);

  const renderTree = (list: IGroupData[]) => {
    return list.map((child) => {
      return (
        <li key={child.id + child.name}>
          {child.children.length > 0 && (
            <i
              className={child.toggle ? "fa fa-minus" : "fa fa-plus"}
              onClick={hanldeToggle(child.id)}
              style={{ paddingRight: "4px" }}
            ></i>
          )}
          <span className={classNames("for-edit", child.click ? "active" : "")}>
            <a className="title active mock-a" onClick={hanldeClick(child.id)}>
              {child.name}
            </a>
            <a
              className="btn btn-primary rounded-pill waves-effect waves-light"
              title="新增"
              data-toggle="modal"
              onClick={hanldeAddClick(child)}
            >
              <i className="icon-plus"></i> 新增
            </a>
            <a
              className="btn btn-icon edit"
              title="刪除"
              data-toggle="modal"
              onClick={hanldeDeleteClick(child)}
            >
              <i className="icon-trash-can1"></i>
            </a>
          </span>
          {child.children.length > 0 && (
            <ul style={{ display: child.toggle ? "block" : "none" }}>
              {renderTree(child.children)}
            </ul>
          )}
        </li>
      );
    });
  };

  return (
    <>
      {/* <MsgDialog {...msgObj} onClose={handleClose} /> */}
      <div className="flex-fill mb-2">
        <div className="rim">
          <div className="for-treeview">
            <ul id="treeview" className="hummingbird-base">
              {renderTree(data)}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default MainTree;
