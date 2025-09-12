'use server'
import { EventDetails } from '@/types/external';
import * as cheerio from 'cheerio';
import 'server-only';

export async function getEvents(username: string, password: string) {
    console.log('Fetching events for', username);
    const response = await fetch("https://eventhubcc.vit.ac.in/EventHub/mainDashboard", {
        "headers": {
            "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
            "accept-language": "en-GB,en;q=0.6",
            "cache-control": "max-age=0",
            "content-type": "application/x-www-form-urlencoded",
            "sec-ch-ua": "\"Not;A=Brand\";v=\"99\", \"Brave\";v=\"139\", \"Chromium\";v=\"139\"",
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": "\"Linux\"",
            "sec-fetch-dest": "document",
            "sec-fetch-mode": "navigate",
            "sec-fetch-site": "same-origin",
            "sec-fetch-user": "?1",
            "sec-gpc": "1",
            "upgrade-insecure-requests": "0",
            "Referer": "https://eventhubcc.vit.ac.in/EventHub/login"
        },
        "body": `validateVitian=1&username=${username}&password=${password}`,
        "method": "POST",
        cache: 'force-cache',
        next: { revalidate: 60 * 60 }
    });
    if (!response.ok) {
        throw new Error(`Failed to fetch events for ${username}: ${response.status} ${response.statusText}`);
    }
    const html = await response.text();
    const $ = cheerio.load(html);
    const events: EventDetails[] = [];
    $('.card.text-center').each((index, element) => {
        const card = $(element);
        const eventDetails: Partial<EventDetails> = {};
        eventDetails.title = card.find('.card-title span').text().trim();
        eventDetails.audience = card.find('.fa-people-carry-box, .fa-user-check').next('span').text().trim();
        const dateString = card.find('.fa-calendar-days').next('span').text().trim();
        eventDetails.date = new Date(dateString);
        eventDetails.location = card.find('.fa-map-location-dot').next('span').text().trim();
        eventDetails.price = parseFloat(card.find('.fa-indian-rupee-sign').next('span').text().trim());
        eventDetails.noStud = parseInt(card.find('.fa-street-view').next('span').text().trim());

        const viewButton = card.find('button.signin');
        if (viewButton.length > 0) {
            eventDetails.status = 'Open';
            const eventIdValue = viewButton.attr('value');
            eventDetails.eventId = eventIdValue !== undefined ? parseInt(eventIdValue) : undefined;
        } else if (card.text().includes('Registration Closed')) {
            eventDetails.status = 'Registration Closed';
        } else {
            eventDetails.status = 'Registration Closed';
        }
        events.push(eventDetails as EventDetails);
    });
    // console.log(`Fetched ${events} events for`, username);
    return events;

}