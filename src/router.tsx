import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

// Works at the domain root and under a GitHub Pages project path (e.g. /ghaida-portfolio/).
const basepath =
  typeof window === "undefined"
    ? "/"
    : new URL(import.meta.env.BASE_URL, window.location.href).pathname.replace(/\/$/, "") || "/";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    basepath,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
