import classNames from "classnames";
import { ButtonProps, ButtonVariant } from "./init";

const Button = (props: ButtonProps) => {
  const {
    text,
    icon,
    variant = ButtonVariant.primary,
    className,
    size = "",
    iconRight = false,
    style,
    ...other
  } = props;

  return (
    <button
      type="button"
      className={classNames(
        "mock-a btn rounded-pill waves-effect",
        variant,
        size,
        className
      )}
      style={style}
      {...other}
    >
      {iconRight ? (
        <>
          {text} <i className={icon}></i>
        </>
      ) : (
        <>
          <i className={icon}></i> {text}{" "}
        </>
      )}
    </button>
  );
};

export default Button;
