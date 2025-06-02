import React from 'react';
import { toast } from "react-toastify";
const Oevent = ({event}) => {
    return (
      <div data-aos={event.id % 2 === 0 ? "fade-right" : "fade-left"}>
        <div
          className={`p-6 md:p-10 xl:p-14 bg-[#d2eae2] rounded-3xl flex items-center justify-between flex-col ${
            event.id % 2 === 0 ? "xl:flex-row-reverse" : "xl:flex-row"
          } gap-4 transform hover:scale-105 duration-300 hover:shadow-xl/30`}
        >
          <img
            className="w-full h-64 rounded-2xl flex-2/3"
            src={event.image}
            alt=""
          />
          <div className="bg-white transform scale-90 sm:scale-100 rounded-2xl p-6 space-y-6">
            <h2 className="text-2xl font-bold">{event.eventName}</h2>
            <p>{event.description}</p>
            <div className="space-y-4">
              <div className="flex justify-between lg:justify-start lg:gap-14 items-center">
                <span className="bg-[#c1dfd5] p-1 px-3 rounded-2xl text-[#1a4939]">
                  {event.category}
                </span>
                <span className="text-[#0EA106] p-1 px-3 rounded-2xl bg-[#c7e4c5]">
                  {event.ticketPrice} tk
                </span>
                <span className="bg-[#c1dfd5] p-1 px-3 rounded-2xl text-[#1a4939]">
                  {event.status}
                </span>
              </div>

              <div className="space-y-2 font-semibold">
                <div className="flex gap-14">
                  <p>
                    Event Started:{" "}
                    <span className="text-gray-500">{event.startDate}</span>
                  </p>
                  <p>
                    Event Started:{" "}
                    <span className="text-gray-500">{event.endDate}</span>
                  </p>
                </div>
                <p>
                  Location:{" "}
                  <span className="text-gray-500">{event.location}</span>
                </p>
              </div>
            </div>
            <button
              onClick={() =>
                toast.warning(
                  "Tickets can only be booked from the vanue right now"
                )
              }
              className="btn bg-[#1a4939] text-white w-full rounded-2xl"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    );
};

export default Oevent;