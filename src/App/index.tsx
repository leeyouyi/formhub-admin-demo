import React from "react";
import { createHashRouter, RouterProvider } from "react-router-dom";
import Root from "./Root";

const router = createHashRouter([
  {
    path: "*",
    Component: Root,
  },
]);

const App = (): React.JSX.Element => {
  return <RouterProvider router={router} />;
};

export default App;
