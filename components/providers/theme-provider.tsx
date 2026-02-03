"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

type ThemeProviderProps = ComponentProps<typeof NextThemesProvider>;

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange={false}
      themes={["theme-light", "theme-dark"]}
      value={{
        light: "theme-light",
        dark: "theme-dark",
      }}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
