"use client";

import { type ReactNode, type SubmitEvent, useRef, useState } from "react";
import { API_URL, MAX_UPLOAD_MB, SEND_ERROR, TRAP_FIELD } from "@/lib/form";
import styles from "./form.module.css";

type Props = {
  /** The address on the forms service that receives the form. */
  action: string;
  button: string;
  success: string;
  children: ReactNode;
};

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

export function SendForm({ action, button, success, children }: Props) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const isAwake = useRef(false);

  /**
   * After a quiet time the forms service needs a few seconds to start. Calling
   * it when a visitor begins to type hides that wait.
   */
  function wakeService() {
    if (isAwake.current) return;
    isAwake.current = true;
    fetch(`${API_URL}/actuator/health/liveness`, { mode: "no-cors" }).catch(
      () => {},
    );
  }

  async function send(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const uploadSize = [...data.values()].reduce(
      (sum, value) => sum + (value instanceof File ? value.size : 0),
      0,
    );
    if (uploadSize > MAX_UPLOAD_MB * 1024 * 1024) {
      setStatus({
        kind: "error",
        message: `Your files are too large (${MAX_UPLOAD_MB} MB together at most).`,
      });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const response = await fetch(`${API_URL}${action}`, {
        method: "POST",
        body: data,
      });
      if (response.ok) {
        form.reset();
        setStatus({ kind: "sent", message: success });
      } else {
        const answer = await response.json().catch(() => null);
        setStatus({ kind: "error", message: answer?.message ?? SEND_ERROR });
      }
    } catch {
      setStatus({ kind: "error", message: SEND_ERROR });
    }
  }

  return (
    <form className={styles.form} onFocus={wakeService} onSubmit={send}>
      {children}
      <div className={styles.trap} aria-hidden>
        <label htmlFor={TRAP_FIELD}>Leave this empty</label>
        <input id={TRAP_FIELD} name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
      </div>
      <div className={styles.wide}>
        <button
          type="submit"
          className="button"
          disabled={status.kind === "sending"}
        >
          {status.kind === "sending" ? "Sending..." : button}
        </button>
        <p className={styles.status} data-kind={status.kind} role="status">
          {status.message}
        </p>
      </div>
    </form>
  );
}
