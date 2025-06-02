import React, { use } from 'react';
import Oevent from './Oevent';

const eventsPromise = fetch("/ongoing.json").then(res=>res.json());
const OngoingEvents = () => {
    const events=use(eventsPromise);
    return (
        <div className='overflow-hidden w-11/12 md:w-10/12 mx-auto py-28 space-y-16 '>
            <h1 data-aos='fade-right' className='text-4xl font-bold '>Ongoing Events</h1>
            {
                events.map(event=><Oevent key={event.id} event={event}></Oevent>)
            }
        </div>
    );
};

export default OngoingEvents;