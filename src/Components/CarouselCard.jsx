import React from 'react';

const CarouselCard = ({event}) => {
    return (
      <div
        className={`carousel__cell number-slide${
          event.id[event.id.length - 1]
        } bg-cover shadow-xl/30`}
        style={{ backgroundImage: `url(${event.thumbnail})`}}
      >
        <div className='bg-linear-to-b from-[#000000d1] to-[#00000000] w-full h-full flex items-start justify-center'>
          <h2 className="pt-7 text-2xl text-center bold text-white">{event.name}</h2>
        </div>
      </div>
    );
};

export default CarouselCard;