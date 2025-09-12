export interface EventDetails {
    title: string;
    audience: string;
    date: Date;
    location: string;
    price: number;
    noStud: number;
    status: 'Registration Closed' | 'Open';
    eventId?: number;
}
export const eventStatusArr = ['Registration Closed', 'Open']