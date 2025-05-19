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
      },
    ],
  },
  {
    path: "*",
    element: <Link to="/">404 Not Found</Link>,
  }
]);