import { createTRPCProxyClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "@repo/api-contract";

const TRPC_URL = `${import.meta.env.VITE_BFF_URL ?? "http://localhost:3002"}/trpc`;

export const trpc = createTRPCProxyClient<AppRouter>({
  links: [
    httpBatchLink({
      url: TRPC_URL,
    }),
  ],
});
