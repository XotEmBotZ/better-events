'use client'
import Event from '@/components/event'
import { EventDetails, eventStatusArr } from "@/types/external"
import { useMemo, useState } from "react"
import { Input } from "./ui/input"
import { useDebounce } from '@/hooks/useDebounce'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Filter } from "lucide-react"
import { Label } from './ui/label'
import { DualRangeSlider } from './ui/dual-range-slider'
import { Button } from './ui/button'
import { ActionResponse } from '@/types/internal'

const EventList = ({ events }: { events: EventDetails[] }) => {
    return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 mt-10">
        {events.map((event, index) => (
            <Event eventDetail={event} key={index} />
        ))}
    </div>
}

const EventContainer = ({ events }: { events: ActionResponse<EventDetails[]> }) => {

    const { eventList, maxStud, maxFee, venueList } = useMemo(() => {
        const eventList = events.data || []
        const maxStud = Math.max(...eventList.map(event => event.noStud))
        const maxFee = Math.min(Math.max(...eventList.map(event => event.fee | 0)), 1000)
        const venueList = Array.from(new Set(eventList.map(event => event.venue)))
        return { eventList, maxStud, maxFee, venueList }
    }, [events.data])

    const [searchText, setSearchText] = useState('')
    const [noStud, setNoStud] = useState([1, maxStud])
    const [fee, setFee] = useState([0, maxFee])
    const [venue, setVenue] = useState('all')

    const debouncedSearchText = useDebounce(searchText, 250)
    const debouncedNoStud = useDebounce(noStud, 250)
    const debouncedFee = useDebounce(fee, 250)
    const debouncedVenue = useDebounce(venue, 250)

    const filteredSortedEvents = useMemo(() => {
        const filtered = eventList.filter(event =>
            event.title.toLowerCase().includes(debouncedSearchText.toLowerCase())
            && (debouncedVenue == 'all' || event.venue.toLowerCase() == debouncedVenue)
            && (event.noStud >= debouncedNoStud[0] && event.noStud <= debouncedNoStud[1])
            && (event.fee > debouncedFee[0] && event.fee < debouncedFee[1] || debouncedFee[1] == maxFee)
        )
        const filteredSort = filtered.sort((a, b) =>
            -1 * (eventStatusArr.findIndex(status => status === a.status) - eventStatusArr.findIndex(status => status === b.status))
        )
        return <EventList events={filteredSort} />
    }, [eventList, debouncedSearchText, debouncedFee, debouncedNoStud, debouncedVenue, maxFee])

    const handleFilterReset = () => {
        setNoStud([1, maxStud])
        setFee([0, maxFee])
        setVenue('all')
    }
    if (!events.success) {
        return <div className="text-red-600">Error: {events.error}</div>
    }
    return (
        <>
            <div className="w-full flex justify-end-safe gap-2">
                <Input
                    className="w-full md:w-70"
                    placeholder="Search events"
                    value={searchText}
                    onChange={e => setSearchText(e.target.value)}
                />
                <Popover>
                    <PopoverTrigger><Filter /></PopoverTrigger>
                    <PopoverContent className='mr-5'>
                        <div className="grid gap-4">
                            <div className="space-y-2">
                                <h4 className="leading-none font-medium">Filters</h4>
                                <p className="text-muted-foreground text-sm">
                                    Filter based on properties
                                </p>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="noStudSlider">Student</Label>
                                <div className='w-full pt-4.5 px-2'>
                                    <DualRangeSlider id="noStudSlider" value={noStud} onValueChange={setNoStud} min={1} max={maxStud} label={val => <span>{val}</span>} step={1} />
                                </div>
                                <Label htmlFor="feeSlider">Fee</Label>
                                <div className='w-full pt-4.5 px-2'>
                                    <DualRangeSlider id="feeSlider" value={fee} onValueChange={setFee} min={1} max={maxFee} label={val => <span>₹{val}</span>} step={1} />
                                </div>
                                <Label htmlFor="venueSelect">Venue</Label>
                                <div className='w-full'>
                                    <Select value={venue} onValueChange={setVenue}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Venue" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value={'all'}>All</SelectItem>
                                            {venueList.map(venue => <SelectItem key={venue} value={venue.toLowerCase()}>{venue}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <Button onClick={handleFilterReset} variant={'destructive'}>Reser Filters</Button>
                                {/* <div className="grid grid-cols-3 items-center gap-4">
                                    <Label htmlFor="maxWidth">Max. width</Label>
                                    <Input
                                        id="maxWidth"
                                        defaultValue="300px"
                                        className="col-span-2 h-8"
                                    />
                                </div> */}
                            </div>
                        </div>
                    </PopoverContent>
                </Popover>
            </div>
            {filteredSortedEvents}
        </>
    )
}
export default EventContainer