import React, { Suspense } from "react";
import { Navigate, useLoaderData, useParams } from "react-router";
import Event from "./Event";


const EventDetails = () => {
  const { id } = useParams();
  const events = useLoaderData();
  const event = events.find((ev) => ev.id == id);
  return (
    <>
      {!event ? (
        <Navigate to={"*"}></Navigate>
      ) : (
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-screen">
              <span className="loading loading-spinner loading-xl"></span>
            </div>
          }
        >
          <Event event={event}></Event>
        </Suspense>
      )}
    </>
  );
};

export default EventDetails;
