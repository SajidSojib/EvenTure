import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { routes } from "./Route/Routes.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode
    fallback={
      <div className="flex items-center justify-center h-screen">
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    }
  >
    <RouterProvider router={routes}></RouterProvider>
  </StrictMode>
);
