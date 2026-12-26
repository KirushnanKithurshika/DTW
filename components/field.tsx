import type { ComponentProps, ReactNode } from "react";
import styles from "./form.module.css";

type FieldProps = {
  name: string;
  label: string;
  hint?: string;
  wide?: boolean;
  /** A select, textarea or other control to use in place of a text box. */
  children?: ReactNode;
} & Omit<ComponentProps<"input">, "id" | "name" | "children">;

/** One labelled box in a form. Children must use the field's name as their id. */
export function Field({ name, label, hint, wide, children, ...input }: FieldProps) {
  return (
    <div className={wide ? styles.wide : undefined}>
      <label htmlFor={name} className={styles.label}>
        {label}
        {!input.required && <span> (optional)</span>}
      </label>
      {children ?? <input id={name} name={name} maxLength={200} {...input} />}
      {hint && <p className={styles.hint}>{hint}</p>}
    </div>
  );
}
