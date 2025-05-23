import React, { use } from 'react';

const offersPromise=fetch("/offers.json").then(res=>res.json());
const Offers = () => {
    const offers=use(offersPromise);
    return (
      <div className="w-11/12 md:w-10/12 mx-auto py-28 space-y-6">
        <h1 data-aos="fade-right" className="text-4xl font-bold text-[#1e5442]">
          What we offer
        </h1>
        <div className="flex flex-col md:flex-row justify-between gap-9">
          {offers.map((offer) => (
            <div key={offer.id} data-aos="fade-up">
              <div
                className="p-8 space-y-6 inset-shadow-sm transform hover:scale-105 duration-300 hover:shadow-xl/30 rounded-3xl"
                style={
                  offer.id.slice(-1) % 2 == 0
                    ? {
                        background:
                          "linear-gradient(180deg, rgb(238, 225, 255),rgba(255, 255, 255, 0) 40%),rgb(255, 255, 255)",
                        border: "3px solid rgb(242, 232, 255)",
                      }
                    : {
                        background:
                          "linear-gradient(180.00deg, rgb(222, 245, 255),rgba(255, 255, 255, 0) 40%),rgb(255, 255, 255)",
                        border: "3px solid rgb(222, 245, 255)",
                      }
                }
                key={offer.id}
              >
                <h1 className="text-6xl">{offer.icon}</h1>
                <div className="space-y-3.5">
                  <h1 className="text-2xl text-[#1a4939] font-bold">
                    {offer.title}
                  </h1>
                  <h3 className="text-gray-600">{offer.description}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
};

export default Offers;