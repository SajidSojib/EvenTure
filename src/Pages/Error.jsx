import React, { useState } from 'react';
import { Link, useNavigation } from 'react-router';
import { Helmet } from 'react-helmet-async';
const Error = () => {
    const navigation = useNavigation();
    const [load, setLoad] = useState(false);
    return (
      <div className="min-h-screen border flex flex-col justify-center items-center">
        <Helmet>
          <title>Error Page</title>
        </Helmet>
        {navigation.state === "loading" && (
          <div className="flex items-center justify-center h-screen">
            <span className="loading loading-spinner loading-xl"></span>
          </div>
        )}
        {load || (
          <div className="flex items-center justify-center h-80">
            <span className="loading loading-dots loading-xl"></span>
          </div>
        )}
        <img
          className="w-2xl"
          src='/404page.jpg'
          alt=""
          onLoad={() => setLoad(true)}
        />
        <p className="text-lg font-semibold text-center text-gray-600">
          Oops! The page you're looking for doesn't exist or has been moved.{" "}
          <br />
          Please click the button below to go back to the Home
        </p>
        <Link className="mt-6" to={"/"}>
          <button className="cursor-pointer relative inline-flex items-center justify-center p-2 px-6 py-2 overflow-hidden font-medium text-primary transition duration-300 ease-out border-2 border-primary rounded-full shadow-md group">
            <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-primary group-hover:translate-x-0 ease">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                ></path>
              </svg>
            </span>
            <span className="absolute flex items-center justify-center w-full h-full text-primary transition-all duration-300 transform group-hover:translate-x-full ease">
              Go to Home
            </span>
            <span className="relative invisible">View Details</span>
          </button>
        </Link>
      </div>
    );
};

export default Error;