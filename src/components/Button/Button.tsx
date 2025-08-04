import { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.scss";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "filled" | "outlined";
}

export default function Button({
  variant = "filled",
  className,
  children,
  ...props
}: ButtonProps) {
  const finalClassName = `${styles.button} ${variant === "outlined" ? styles.outlined : ""} ${className ?? ""}`.trim();

  return (
    <button className={finalClassName} {...props}>
      {children}
    </button>
  );
}