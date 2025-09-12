export interface EventDetails {
    title: string;
    audience: string;
    date: Date;
    venue: string;
    fee: number;
    noStud: number;
    minNoStud: number;
    status: 'Registration Closed' | 'Open';
    eventId?: number;
}
export const eventStatusArr = ['Registration Closed', 'Open']