import React from 'react';
import { FaLocationDot } from "react-icons/fa6";
import { toast } from "react-toastify";
import { IoBookmarksSharp } from "react-icons/io5";
import { Helmet } from "react-helmet-async";

const Event = ({ event }) => {
    return (
      <div>
        <Helmet>
          <title>{event.id} | Eventure</title>
        </Helmet>
        <div className="overflow-hidden relative flex flex-col-reverse py-16 lg:pt-0 lg:flex-col lg:pb-0">
          {/* image */}
          <div data-aos="fade-left" className="inset-y-0 top-0 right-0 z-0 w-full max-w-xl px-4 mx-auto md:px-0 lg:pr-0 lg:mb-0 lg:mx-0 lg:w-7/12 lg:max-w-full lg:absolute xl:px-0">
            <svg
              className="absolute left-0 hidden h-full text-white transform -translate-x-1/2 lg:block"
              viewBox="0 0 100 100"
              fill="currentColor"
              preserveAspectRatio="none slice"
            >
              <path d="M50 0H100L50 100H0L50 0Z" />
            </svg>
            <img
              className="object-cover w-full h-56 rounded shadow-lg lg:rounded-none lg:shadow-none md:h-96 lg:h-full"
              src={event.thumbnail}
              alt=""
            />
          </div>

          {/* info */}
          <div data-aos="fade-right" className="relative flex flex-col items-start w-full max-w-xl px-4 mx-auto md:px-0 lg:px-8 lg:max-w-screen-xl">
            <div className="mb-16 lg:my-40 lg:max-w-lg lg:pr-5">
              <p className="inline-block px-3 py-1 mb-4 font-semibold tracking-wider text-sm text-white uppercase rounded-full bg-[#36705e]">
                {event.category}
              </p>
              <h2 className="mb-5 font-sans text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl sm:leading-none">
                {event.name}
              </h2>
              <p className="pr-5 mb-5 text-base text-gray-700 md:text-lg">
                {event.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <button className="flex sm:text-lg items-center gap-2 btn bg-white rounded-4xl border-2 border-[#36705e] text-[#36705e]">
                  <span>Entry Fee: </span>
                  <span>{event.entry_fee}tk</span>
                </button>
                <button className="flex sm:text-lg items-center gap-2 btn bg-white rounded-4xl border-2 border-[#36705e] text-[#36705e]">
                  <span>Date: </span>
                  <span>{event.date}</span>
                </button>
              </div>
              <div className="mt-3 flex gap-4 items-center">
                <button className="flex flex-wrap sm:text-lg items-center gap-2 btn bg-[#36705e] rounded-4xl border-2 border-[#36705e] text-white">
                  <FaLocationDot size={20} />
                  <span className='hidden md:block'>Location: </span>
                  <span>{event.location}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* form */}
        <form
          data-aos="fade-up"
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("A seat has been reserved successfully!");
          }}
          className="mb-28 card bg-base-100 mx-auto w-full max-w-xl shrink-0  p-8 sm:transform sm:scale-105 shadow-primary shadow-2xl rounded-3xl"
        >
          <h1 className="text-5xl text-primary text-center">Reserve a seat!</h1>
          <div className="card-body">
            <fieldset className="fieldset flex-col flex items-center">
              <input
                type="text"
                required
                className="input"
                placeholder="Name"
              />
              <input
                type="text"
                required
                className="input"
                placeholder="Email"
              />
              <button
                type="submit"
                className="btn-wide mt-3 justify-center relative inline-flex items-center px-8 py-1 overflow-hidden text-base font-medium text-primary border-3 border-primary rounded-sm hover:text-white group hover:bg-gray-50 group cursor-pointer"
              >
                <span className="absolute left-0 block w-full h-0 transition-all bg-primary opacity-100 group-hover:h-full top-1/2 group-hover:top-0 duration-400 ease"></span>
                <span className="absolute right-0 flex items-center justify-start w-10 h-10 duration-300 transform translate-x-full group-hover:-translate-x-8 ease">
                  <IoBookmarksSharp size={18} />
                </span>
                <span className="relative">Reserve Seat</span>
              </button>
            </fieldset>
          </div>
        </form>
      </div>
    );
};

export default Event;