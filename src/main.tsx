import App from "App";
import ScrollTo from "components/ScrollTo";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import store from "store/index.tsx";
import "./styles/app.scss";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
      <ScrollTo />
    </Provider>
  </StrictMode>
);
