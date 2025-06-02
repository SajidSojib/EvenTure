import React, { Suspense } from 'react';
import Hero from '../Components/Hero';
import { useLoaderData } from 'react-router';
import UpcomingEvents from '../Components/UpcomingEvents';
import OngoingEvents from '../Components/OngoingEvents';
import Offers from '../Components/Offers';
import Reviews from '../Components/Reviews';
import { Helmet } from 'react-helmet-async';
const Home = () => {
    const events = useLoaderData();
    return (
      <div className='overflow-hidden'>
        <Helmet>
          <title>Home | Eventure</title>
        </Helmet>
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
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-screen">
              <span className="loading loading-spinner loading-xl"></span>
            </div>
          }
        >
          <Offers></Offers>
        </Suspense>
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-screen">
              <span className="loading loading-spinner loading-xl"></span>
            </div>
          }
        >
          <Reviews></Reviews>
        </Suspense>
      </div>
    );
};

export default Home;