'use client'
import Event from '@/components/event'
import { EventDetails, eventStatusArr } from "@/types/external"
import { useMemo, useState } from "react"
import { Input } from "./ui/input"
import { useDebounce } from '@/hooks/useDebounce'

const EventList = ({ events }: { events: EventDetails[] }) => {
    return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
        {events.map((event, index) => (
            <Event eventDetail={event} key={index} />
        ))}
    </div>
}

const EventContainer = ({ events }: { events: ActionResponse<EventDetails[]> }) => {
    if (!events.success) {
        return <div className="text-red-600">Error: {events.error}</div>
    }
    const eventList = events.data || []
    const [searchText, setSearchText] = useState('')

    const debouncedSearchText = useDebounce(searchText, 1000)

    const filteredSortedEvents = useMemo(() => {
        const filtered = eventList.filter(event =>
            event.title.toLowerCase().includes(debouncedSearchText.toLowerCase())
        )
        const filteredSort = filtered.sort((a, b) =>
            -1 * (eventStatusArr.findIndex(status => status === a.status) - eventStatusArr.findIndex(status => status === b.status))
        )
        return <EventList events={filteredSort} />
    }, [eventList, debouncedSearchText])

    return (
        <>
            <div className="w-full flex justify-end-safe">
                <Input
                    className="w-full md:w-70"
                    placeholder="Search events"
                    value={searchText}
                    onChange={e => setSearchText(e.target.value)}
                />
            </div>
            {filteredSortedEvents}
        </>
    )
}
export default EventContainer