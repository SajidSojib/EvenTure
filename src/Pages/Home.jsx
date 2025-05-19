import React from 'react';
import Hero from '../Components/Hero';
import { useLoaderData } from 'react-router';
import UpcomingEvents from '../Components/UpcomingEvents';
const Home = () => {
    const events = useLoaderData();
    
    return (
        <div>
            <Hero events={events}></Hero>
            <UpcomingEvents events={events}></UpcomingEvents>
        </div>
    );
};

export default Home;