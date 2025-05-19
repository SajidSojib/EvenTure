import { createBrowserRouter, Link } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home";

export const routes = createBrowserRouter([
  {
    path: "/",
    Component: Root,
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
    element: <Link to="/">404 Not Found</Link>,
  }
]);