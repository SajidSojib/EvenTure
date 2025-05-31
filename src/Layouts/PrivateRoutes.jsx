import React, { use } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const PrivateRoutes = ({ children }) => {
    const location = useLocation();
    const {user, loading} = use(AuthContext);
    if (loading) {
      return (
        <div className="flex items-center mx-auto loading loading-infinity loading-xl"></div>
      );
    }
    if (!user) {
      return <Navigate state={location?.pathname} to="/login"></Navigate>;
    }

    return children;
};

export default PrivateRoutes;
