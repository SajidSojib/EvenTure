import { createBrowserRouter, Link } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home";
import Error2 from "../Pages/Error2";
import Error from "../Pages/Error";

export const routes = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement:Error2,
    children: [
      {
        index: true,
        Component: Home,
        hydrateFallbackElement: (
          <div className="flex items-center justify-center h-screen">
            <span className="loading loading-dots loading-xl"></span>
          </div>
        ),
        loader: () => fetch("/events.json"),
      }
    ],
  },
  {
    path: "*",
    element: <Error></Error>,
  }
]);