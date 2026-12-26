import { createRoot } from "react-dom/client";
import { QueryClient } from "@tanstack/react-query";
import { createHashHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { Route as Root } from "./routes/__root";
import "./styles.css";

Object.assign(Root.options, { shellComponent: undefined });

const router = createRouter({
  routeTree,
  history: createHashHistory(),
  context: { queryClient: new QueryClient() },
});

createRoot(document.getElementById("root")!).render(<RouterProvider router={router} />);
