"use client";

import { ReactQueryProvider, ReactQueryProviderProps } from "./ReactQueryProvider";

export function ClientProviders({ children }: ReactQueryProviderProps) {
  return <ReactQueryProvider>{children}</ReactQueryProvider>;
}