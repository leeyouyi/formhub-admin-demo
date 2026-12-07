import { lazy } from "react";
import { RouteProps } from "react-router-dom";

const ComponentGallery = lazy(
  async () => await import("page/Showcase/ComponentGallery")
);
const About = lazy(async () => await import("page/Showcase/About"));

const path = "/showcase";

export enum EshowcaseRoute {
  共用元件展示 = `${path}/components`,
  關於這個專案 = `${path}/about`,
}

/** 作品集專用頁面 router */
const showcaseRoute: RouteProps[] = [
  { path: EshowcaseRoute.共用元件展示, element: <ComponentGallery /> },
  { path: EshowcaseRoute.關於這個專案, element: <About /> },
];
export default showcaseRoute;
