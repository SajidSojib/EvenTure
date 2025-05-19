import React, { Suspense } from 'react';
import Hero from '../Components/Hero';
import { useLoaderData } from 'react-router';
import UpcomingEvents from '../Components/UpcomingEvents';
import OngoingEvents from '../Components/OngoingEvents';
const Home = () => {
    const events = useLoaderData();
    
    return (
      <div>
        <Hero events={events}></Hero>
        <UpcomingEvents events={events}></UpcomingEvents>
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-screen">
              <span className="loading loading-spinner loading-xl"></span>
            </div>
          }
        >
          <OngoingEvents></OngoingEvents>
        </Suspense>
      </div>
    );
};

export default Home;