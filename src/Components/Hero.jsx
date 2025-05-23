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
    setTimeout(() => rotate(), 50);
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
      [
        carousel,
        (slider) => {
          let timeout;
          let mouseOver = false;
          let started = false;

          const clearNextTimeout = () => clearTimeout(timeout);

          const nextTimeout = () => {
            clearTimeout(timeout);
            if (mouseOver || !slider.track.details || !started) return;

            timeout = setTimeout(() => {
              const next =
                (slider.track.details.abs + 1) % slider.slides.length;
              slider.moveToIdx(next);
            }, 3000);
          };

          slider.on("created", () => {
            requestAnimationFrame(() => {
              setTimeout(() => {
                started = true;
                nextTimeout();
              }, 300);
            });

            slider.container.addEventListener("mouseover", () => {
              mouseOver = true;
              clearNextTimeout();
            });

            slider.container.addEventListener("mouseout", () => {
              mouseOver = false;
              nextTimeout();
            });
          });

          slider.on("dragStarted", clearNextTimeout);
          slider.on("animationEnded", nextTimeout);
          slider.on("updated", nextTimeout);
        },
      ]
    );
    return (
      <div className="w-11/12 md:w-10/12 space-y-14 mt-8 mx-auto py-24">
        <div className="text-center space-y-5">
          <h1 data-aos="fade-up" className="cinzel text-5xl font-bold text-[#307a62]">
            Discover Local Events
          </h1>
          <p data-aos="fade-up" className="mt-4 w-2/3 mx-auto text-lg text-gray-500">
            Explore tech conferences, business meetups, art exhibitions, sports
            events, and more — all happening near you. Join the experience,
            connect with your community, and never miss out again.
          </p>
        </div>

        {/* slider */}
        <div data-aos="zoom-in-up" className="wrapper ">
          <div className="scene mx-auto sm:mt-5 md:mt-7 lg:mt-10 xl:mt-18 transform scale-85 sm:scale-115 md:scale-120 lg:scale-125 xl:scale-170">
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