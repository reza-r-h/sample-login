import { InputHTMLAttributes } from "react";
import styles from './Input.module.scss';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({
  label,
  error,
  className,
  ...inputProps
}: InputProps) {
  const inputClassName = `${styles.inputField}${error ? ` ${styles.error}` : ''}${className ? ` ${className}` : ''}`;

  return (
    <div className={styles.inputWrapper}>
      {label && <label>{label}</label>}
      <input
        className={inputClassName}
        {...inputProps}
      />
      {error && <div className={styles.errorText}>{error}</div>}
    </div>
  );
}