import React from 'react';
import { useNavigate } from 'react-router';

const Uevent = ({event}) => {
    const navigate = useNavigate();
    return (
      <div data-aos="fade-up">
        <div className="bg-white rounded-2xl flex flex-col gap-4 transform hover:scale-105 duration-300 hover:shadow-xl/30">
          <img
            className="w-full h-52 rounded-t-2xl"
            src={event.thumbnail}
            alt=""
          />
          <div className="p-6 space-y-6">
            <h2 className="text-2xl font-bold">{event.name}</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="bg-[#c1dfd5] p-1 px-3 rounded-2xl text-[#1a4939]">
                  {event.category}
                </span>
                <span className="text-[#0EA106] p-1 px-3 rounded-2xl bg-[#c7e4c5]">
                  {event.entry_fee} tk
                </span>
              </div>

              <div className="space-y-2 font-semibold">
                <p>
                  Event Date:{" "}
                  <span className="text-gray-500">{event.date}</span>
                </p>
                <p>
                  Location:{" "}
                  <span className="text-gray-500">{event.location}</span>
                </p>
              </div>
            </div>
            <button onClick={()=>navigate(`/events/${event.id}`)} className="btn bg-[#1a4939] text-white w-full rounded-2xl">
              View More
            </button>
          </div>
        </div>
      </div>
    );
};

export default Uevent;