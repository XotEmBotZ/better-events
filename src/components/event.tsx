import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { getEventImageUrl, postRedirect } from "@/lib/utils"
import { EventDetails } from "@/types/external"
import { format } from "date-fns"
import { ImageOff, UserRound } from "lucide-react"
import ImageWithFallback from "./image-with-fallback"
import { Button } from "./ui/button"

const Event = ({ eventDetail }: Readonly<{ eventDetail: EventDetails }>) => {
    const handleRedirect = (eventId: number) => {
        const dataToSend = {
            eid: `${eventId}`,
        };
        postRedirect('https://eventhubcc.vit.ac.in/EventHub/eventPreview', dataToSend);
    }
    return (
        <Card >
            <CardContent>
                {eventDetail.eventId && <figure className="relative aspect-[3/4] w-full">
                    {eventDetail.eventId && <ImageWithFallback src={getEventImageUrl(eventDetail.eventId)} alt={eventDetail.title} fallback={<ImageOff className="w-full h-full text-muted" />} fill />}
                </figure>}
            </CardContent>

            <CardHeader>
                <CardTitle>{eventDetail.title}</CardTitle>
                <CardDescription>{eventDetail.venue}</CardDescription>
                <CardDescription>{format(eventDetail.date, 'EEEE, dd MMM yyyy')}</CardDescription>
                <CardDescription>{eventDetail.audience}</CardDescription>
                <CardAction className="flex"><UserRound className="text-xs" />{eventDetail.minNoStud && eventDetail.minNoStud != eventDetail.noStud ? `${eventDetail.minNoStud}-` : ''}{eventDetail.noStud | 0}</CardAction>
            </CardHeader>
            <CardFooter>
                <Button onClick={() => handleRedirect(eventDetail.eventId || 0)} disabled={eventDetail.status === 'Registration Closed'}>{eventDetail.fee ? `₹${eventDetail.fee}` : "Free"}</Button>
            </CardFooter>
        </Card>
    )
}
export default Event