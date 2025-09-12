
import EventContainer from "@/components/events-container";
import { H1 } from "@/lib/typography";
import { Bitcount_Prop_Double } from 'next/font/google';
import { ReactElement, Suspense, use } from "react";
import { getEvents } from "./actions";
import EventsContainer from "@/components/events-container";
const bitcountFnt = Bitcount_Prop_Double({ subsets: ['latin'], })

function EventsSuspenseContainer(): ReactElement {
  const events = use(getEvents())
  return <EventsContainer events={events} />
}

export default async function Home() {

  return <>
    <main className="p-3 bg-background mt-15 text-foreground">
      <H1 className={bitcountFnt.className + ' text-8xl'}>A Better Events-hub for everyone</H1>
      <Suspense fallback={<p>Loading events...</p>}>
        <EventsSuspenseContainer />
      </Suspense>
    </main>
  </>
}
