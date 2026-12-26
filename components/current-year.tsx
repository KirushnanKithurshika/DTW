"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Shows this year, even when the website was last built in an earlier year. */
export function CurrentYear({ builtIn }: { builtIn: number }) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => builtIn,
  );
}
