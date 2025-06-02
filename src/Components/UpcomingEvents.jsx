import React from 'react';
import Uevent from './Uevent';

const UpcomingEvents = ({events}) => {
    return (
        <div className='w-11/12 md:w-10/12 mx-auto py-28 space-y-6'>
            <h1 data-aos='fade-right' className='text-4xl font-bold '>Upcoming Events</h1>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 bg-[#c1dfd5] p-6 md:p-10 xl:p-18 rounded-3xl'>
                {
                    events.map(event=><Uevent key={event.id} event={event}></Uevent>)
                }
            </div>
        </div>
    );
};

export default UpcomingEvents;