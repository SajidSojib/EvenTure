import React, { Suspense, useEffect } from "react";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router";
import Footer from "../Components/Footer";
import { ToastContainer } from "react-toastify";
import AOS from "aos";
import "aos/dist/aos.css";
const Root = () => {
  useEffect(() => {
    AOS.init({duration: 1000, anchorPlacement: "top-center"});
  }, []);
  return (
    <div>
      <Navbar></Navbar>

      <div className="min-h-[calc(100vh-256px)]">
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-screen">
              <span className="loading loading-spinner loading-xl"></span>
            </div>
          }
        >
          <Outlet></Outlet>
        </Suspense>
      </div>

      <Footer></Footer>
      <ToastContainer />
    </div>
  );
};

export default Root;
