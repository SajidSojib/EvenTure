import React from 'react';
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import CarouselCard from './CarouselCard';

const carousel = (slider) => {
  const z = 300;
  function rotate() {
    const deg = 360 * slider.track.details.progress;
    slider.container.style.transform = `translateZ(-${z}px) rotateY(${-deg}deg)`;
  }
  slider.on("created", () => {
    const deg = 360 / slider.slides.length;
    slider.slides.forEach((element, idx) => {
      element.style.transform = `rotateY(${deg * idx}deg) translateZ(${z}px)`;
    });
  });
  slider.on("detailsChanged", rotate);
};

const Hero = ({events}) => {

    const [sliderRef] = useKeenSlider(
      {
        loop: true,
        selector: ".carousel__cell",
        renderMode: "custom",
        mode: "free-snap",
      },
      [carousel]
    );
    return (
      <div className="w-11/12 md:w-10/12 space-y-14 mx-auto py-24">
        <div className="text-center space-y-5">
          <h1 className="text-5xl font-bold text-[#307a62]">
            Discover Local Events
          </h1>
          <p className="mt-4 w-2/3 text-lg mx-auto text-[#6fa694]">
            Explore tech conferences, business meetups, art exhibitions, sports
            events, and more — all happening near you. Join the experience,
            connect with your community, and never miss out again.
          </p>
        </div>

        {/* slider */}
        <div className="wrapper ">
          <div className="scene mx-auto sm:mt-5 md:mt-7 lg:mt-10 xl:mt-14 transform scale-85 sm:scale-115 md:scale-120 lg:scale-125 xl:scale-170">
            <div className="carousel keen-slider" ref={sliderRef}>
                {
                    events.map(event => <CarouselCard key={event.id} event={event}></CarouselCard>)
                }
              
            </div>
          </div>
        </div>
      </div>
    );
};

export default Hero;