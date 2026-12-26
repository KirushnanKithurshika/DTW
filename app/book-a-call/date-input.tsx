"use client";

/** Tomorrow on the visitor's calendar, written as 2026-12-31. */
function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** A day picker that starts from tomorrow. */
export function DateInput() {
  return (
    <input
      id="date"
      name="date"
      type="date"
      required
      ref={(input) => {
        // Set in the browser, because the page itself is prepared ahead of time.
        if (input) input.min = tomorrow();
      }}
    />
  );
}
