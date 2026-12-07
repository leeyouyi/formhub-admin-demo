import { Iprops } from "./type";
import { useEffect } from "react";

export const Loading = (props: Iprops): JSX.Element => {
  const { loading, close = false } = props;
  const body = document.querySelector("body") as HTMLBodyElement;
  useEffect(() => {
    if (loading) {
      body.style.overflow = "hidden";

      if (close) {
        setTimeout(() => {
          body.style.overflow = "unset";
        }, 100);
      }
    }
    if (!loading) {
      body.style.overflow = "unset";
    }

    return () => {
      if (!loading) {
        body.style.overflow = "unset";
      }
    };
  }, [body, close, loading]);

  return (
    <div
      className="fixed-loading-wrap"
      style={loading ? { display: "block" } : undefined}
    >
      <div className="fixed-loading">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <p>請稍後...</p>
    </div>
  );
};
