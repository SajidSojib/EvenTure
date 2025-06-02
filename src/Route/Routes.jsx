import { createBrowserRouter, Link } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home";
import Error2 from "../Pages/Error2";
import Error from "../Pages/Error";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Upgrade from "../Pages/Upgrade";
import ForgetPass from "../Pages/ForgetPass";
import PrivateRoutes from "../Layouts/PrivateRoutes";
import Details from "../Pages/Details";
import EventDetails from "../Pages/EventDetails";

export const routes = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: Error2,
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
      },
      {
        path: "/events/:id",
        hydrateFallbackElement: (
          <div className="flex items-center justify-center h-screen">
            <span className="loading loading-dots loading-xl"></span>
          </div>
        ),
        loader: () => fetch("/events.json"),
        element: (
          <PrivateRoutes>
            <EventDetails></EventDetails>
          </PrivateRoutes>
        ),
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/forget-password",
        Component: ForgetPass,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/upgrade",
        element: (
          <PrivateRoutes>
            <Upgrade></Upgrade>
          </PrivateRoutes>
        ),
        hydrateFallbackElement: (
          <div className="flex items-center justify-center h-screen">
            <span className="loading loading-dots loading-xl"></span>
          </div>
        ),
        loader: () => fetch("/premium.json"),
      },
      {
        path: "/profile",
        element: (
          <PrivateRoutes>
            <Details></Details>
          </PrivateRoutes>
        ),
      },
    ],
  },

  {
    path: "*",
    element: <Error></Error>,
  },
]);