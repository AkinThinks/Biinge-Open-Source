// app/providers.tsx
"use client";

import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "react-query";

const breakpoints = {
  sm: "40em", // Small devices (480px and above)
  md: "70em", // Medium devices (1024px, iPad Pro)
  lg: "75em", // Large devices (1200px and above)
  xl: "80em", // Extra large devices (1280px and above)
  "2xl": "96em", // Custom extra breakpoint (1536px and above)
};

const theme = extendTheme({
  colors: {
    brand: {
      white: "#FFFFFF",
      primary: "#1A365D",
      subtext: "#h",
      input: "#C7C7C7",
      btnPrimaryText: "#F4F2F0",
    },
  },
  breakpoints,
});

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <ChakraProvider theme={theme}>{children}</ChakraProvider>
    </QueryClientProvider>
  );
}
