import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { getEventImageUrl } from "@/lib/utils"
import { EventDetails } from "@/types/external"
import Image from "next/image"

export const Event = ({ eventDetail }: Readonly<{ eventDetail: EventDetails }>) => {
    return (
        <Card >
            <CardContent>
                <figure className="relative aspect-[2/3] w-full">
                    {eventDetail.eventId && <Image src={getEventImageUrl(eventDetail.eventId)} alt={eventDetail.title} fill />}
                </figure>
            </CardContent>

            <CardHeader>
                <CardTitle>{eventDetail.title}</CardTitle>
                <CardDescription>{eventDetail.location}</CardDescription>
                <CardDescription>{eventDetail.date.toUTCString()}</CardDescription>
                <CardDescription>{eventDetail.audience}</CardDescription>
                <CardAction>{eventDetail.noStud | 0}</CardAction>
            </CardHeader>
            <CardFooter>
                <p>{eventDetail.status}-{eventDetail.price}</p>
            </CardFooter>
        </Card>
    )
}
