import React, { Suspense, useEffect } from "react";
import Navbar from "../Components/Navbar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../Components/Footer";
import { ToastContainer } from "react-toastify";
import AOS from "aos";
import "aos/dist/aos.css";
const Root = () => {
  const {state} = useNavigation();
  useEffect(() => {
    AOS.init({duration: 1000, anchorPlacement: "top-center"});
  }, []);
  return (
    <div>
      <Navbar></Navbar>

      <main className="min-h-[calc(100vh-256px)]">
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-screen">
              <span className="loading loading-spinner loading-xl"></span>
            </div>
          }
        >
          {state === "loading" ? (
            <div className="flex items-center justify-center h-screen">
              <span className="loading loading-spinner loading-xl"></span>
            </div>
          ) : (
            <Outlet></Outlet>
          )}
        </Suspense>
      </main>

      <Footer></Footer>
      <ToastContainer />
    </div>
  );
};

export default Root;
