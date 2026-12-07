import { HTMLAttributes, useEffect, useRef, useState } from "react";
import FloatScrollButton from "./FloatScrollButton";

const ScrollTo = (
  props: HTMLAttributes<HTMLDivElement>
  // props: any
): JSX.Element => {
  const { children, ...other } = props;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const html = document.querySelector("html");

  const handleScroll = () => {
    // setScrollY(scrollRef.current?.scrollTop || 0);
    setScrollY(html?.scrollTop || 0);
  };

  const scrollTo = () => {
    html?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    document.addEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      id="scroll"
      className={"scroll"}
      {...other}
      ref={scrollRef}
      onScroll={handleScroll}
    >
      {children}
      {scrollY > 50 && <FloatScrollButton scrollTo={scrollTo} />}
    </div>
  );
};

export default ScrollTo;
