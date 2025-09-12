import { EventDetails, eventStatusArr } from "@/types/external";
import { getEvents } from "./actions";
import { Suspense, use } from "react";
import Image from "next/image";
import { Bitcount_Prop_Double } from 'next/font/google'
import { H1 } from "@/lib/typography";
import { Event } from "@/components/event";
const bitcountFnt = Bitcount_Prop_Double({ subsets: ['latin'], })


const Events = () => {
  const events: EventDetails[] = use(getEvents(process.env.TEMP_USERNAME as string, process.env.TEMP_PASSWORD as string))

  const sortEvents = (a: EventDetails, b: EventDetails) => {
    return -1 * (eventStatusArr.findIndex(status => status === a.status) - eventStatusArr.findIndex(status => status === b.status))
  }
  return <>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
      {events.sort(sortEvents).map((event, index) => <Event eventDetail={event} key={index} />)}
    </div>
  </>
}

export default async function Home() {
  return <>


    <main className="p-3 bg-background mt-15 text-foreground">
      <H1 className={bitcountFnt.className + ' text-8xl'}>A Better Events-hub for everyone</H1>
      <Suspense fallback={<p>Loading events...</p>}>
        <Events />
      </Suspense>
    </main>
  </>
}
