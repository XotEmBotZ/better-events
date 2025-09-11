import { EventDetails } from "@/types/external";
import { getEvents } from "./actions";
import { Suspense, use } from "react";

const Events = () => {
  const events: EventDetails[] = use(getEvents("", ""))
  return <>
    {events.map((event, index) => {
      return <div key={index}>
        <h2>{event.title}</h2>
        <p>Audience: {event.audience}</p>
        <p>Date: {event.date}</p>
        <p>Location: {event.location}</p>
        <p>Price: {event.price}</p>
        <p>Views: {event.views}</p>
        <p>Status: {event.status}</p>
        {event.eventId && <p>Event ID: {event.eventId}</p>}
        <hr />
      </div>
    })}
  </>
}

export default async function Home() {
  return <>
    <main>
      <Suspense fallback={<p>Loading events...</p>}>
        <Events />
      </Suspense>
    </main>
  </>
}
