import React, { use } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { FaLocationDot } from "react-icons/fa6";

const reviewsPromise = fetch("/review.json").then((res) => res.json());

const Reviews = () => {
  const reviews = use(reviewsPromise);
  
  return (
    <div
      className={`hidden py-28 w-11/12 md:w-10/12 gap-14 md:gap-0 mx-auto flex flex-col md:flex-row justify- items-center`}
    >
      <div data-aos="fade-right" className="space-y-6 md:space-y-14 flex-2">
        <button className="border-b-4 pb-2 border-primary text-2xl text-primary font-semibold">
          TESTIMONIAL
        </button>
        <h1 className="font-semibold text-6xl text-primary cinzel">
          Clients <br />
          Reviews!
        </h1>
        <div className="inline-block">
          <div className="flex items-center flex-col">
            <img className="w-14 rounded-full" src="/logoRound.jpeg" alt="" />
            <h2 className="cinzel text-primary text-4xl font-bold">EvenTure</h2>
          </div>
        </div>
      </div>

      {/* caurousel */}
      {/* <div className="bg-gray-800"> */}
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper bg-gray-800 max-w-lg xl:max-w-7xl flex-3 rounded-2xl"
      >
        {reviews.map((rev) => (
          <SwiperSlide className="p-14 space-y-5 text-white " key={rev.id}>
            <div data-aos="fade-up" className="flex items-center flex-col gap-4">
              <img className="w-14 rounded-full" src={rev.image} alt="" />
              <h2 className="cinzel text-4xl font-bold">{rev.name}</h2>
              <p className="opacity-70">{rev.review}</p>
              <div className="mt-3 space-y-2 text-center">
                <p className="flex items-center font-semibold gap-1.5">
                  <FaLocationDot size={20} />
                  {rev.attendedEvent}
                </p>
                <p>Rating: {rev.stars}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {/* </div> */}
    </div>
  );
};

export default Reviews;
