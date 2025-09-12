
import EventContainer from "@/components/events-container";
import { H1 } from "@/lib/typography";
import { Bitcount_Prop_Double } from 'next/font/google';
import { ReactElement, Suspense, use } from "react";
import { getEvents } from "./actions";
import EventsContainer from "@/components/events-container";
import { Badge } from "@/components/ui/badge"

const bitcountFnt = Bitcount_Prop_Double({ subsets: ['latin'], })

function EventsSuspenseContainer(): ReactElement {
  const events = use(getEvents())
  return <EventsContainer events={events} />
}

export default async function Home() {

  return <>
    <main className="p-3 bg-background mt-15 text-foreground text-center">
      <H1 className={bitcountFnt.className + ' text-8xl'}>Events Hub, but BETTER</H1>
      <Badge variant="default">V2 Comming Soon!</Badge>
      <Suspense fallback={<p>Loading events...</p>}>
        <EventsSuspenseContainer />
      </Suspense>
    </main>
  </>
}
