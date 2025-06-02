import React from "react";
import { useLoaderData } from "react-router";
import { IoCheckmarkDoneCircle } from "react-icons/io5";
import { BsCartCheckFill } from "react-icons/bs";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet-async";

const Upgrade = () => {
  const premiumData = useLoaderData();

  return (
    <div className="relative w-full h-full">
      <Helmet><title>Upgrade | Eventure</title></Helmet>
      <div className="absolute hidden w-full bg-gray-50 lg:block h-96" />
      <div className="relative px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-10/12 md:px-24 lg:px-8 lg:py-20">
        <div
          data-aos="zoom-in"
          className="max-w-2xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12"
        >
          <h2 className="max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-gray-900 sm:text-4xl md:mx-auto">
            <span className="relative inline-block">
              <svg
                viewBox="0 0 52 24"
                fill="currentColor"
                className="absolute top-0 left-0 z-0 hidden w-32 -mt-8 -ml-20 text-gray-400 lg:w-32 lg:-ml-28 lg:-mt-10 sm:block"
              >
                <defs>
                  <pattern
                    id="2c67e949-4a23-49f7-bf27-ca140852cf21"
                    x="0"
                    y="0"
                    width=".135"
                    height=".30"
                  >
                    <circle cx="1" cy="1" r=".7" />
                  </pattern>
                </defs>
                <rect
                  fill="url(#2c67e949-4a23-49f7-bf27-ca140852cf21)"
                  width="52"
                  height="24"
                />
              </svg>
              <span className="relative">Unlock</span>
            </span>{" "}
            Premium Access
          </h2>
          <p className="text-base text-gray-700 md:text-lg">
            Join Eventure Premium to enjoy exclusive features, early access, VIP
            perks, and the ultimate event discovery experience tailored just for
            you.
          </p>
        </div>
        <div className="grid max-w-screen-2xl gap-10 md:grid-cols-2 xl:grid-cols-3 sm:mx-auto">
          {premiumData.map((data, i) => (
            <div data-aos="fade-up" key={data.id}>
              <div className="p-5 bg-[#d5eae3] rounded-xl">
                <div className="bg-white rounded-2xl p-4">
                  <div className="mb-4 text-center">
                    <div className="flex border-b-2 border-dashed border-b-primary items-center justify-between mb-5">
                      <p className="mb-2 text-3xl font-semibold text-primary">
                        {data.highlight}
                      </p>
                      <p className="text-xl font-medium tracking-wide text-primary">
                        {data.name}
                      </p>
                    </div>
                    <div className="flex my-9 items-center justify-center">
                      <p className="mr-2 text-5xl font-semibold text-primary lg:text-6xl">
                        ${data.price}
                      </p>
                      <p className="text-lg text-gray-500">/ month</p>
                    </div>
                  </div>
                  <ul className="mb-8 space-y-3">
                    {data.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <p className="font-medium text-gray-600">
                          <IoCheckmarkDoneCircle
                            color="#1a4939"
                            size={20}
                            className="inline"
                          />{" "}
                          {feature}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => toast.success(data.successMessage)}
                    className="mt-3 w-full justify-center relative inline-flex items-center px-8 py-1 overflow-hidden text-base font-medium text-primary border-3 border-primary rounded-sm hover:text-white group hover:bg-gray-50 group cursor-pointer"
                  >
                    <span className="absolute left-0 block w-full h-0 transition-all bg-primary opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
                    <span
                      className={`absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full ${
                        i == 2
                          ? "group-hover:-translate-x-17"
                          : "group-hover:-translate-x-10"
                      } ease`}
                    >
                      <BsCartCheckFill size={25} />
                    </span>
                    <span className="relative">{data.buttonLabel}</span>
                  </button>
                </div>
              </div>
              <div className="w-11/12 h-2 mx-auto bg-[#c1dfd5] rounded-b opacity-75" />
              <div className="w-10/12 h-2 mx-auto bg-[#c1dfd5] rounded-b opacity-50" />
              <div className="w-9/12 h-2 mx-auto bg-[#c1dfd5] rounded-b opacity-25" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Upgrade;
