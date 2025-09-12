import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getEventImageUrl(eventId: number) {
  return `https://eventhubcc.vit.ac.in/EventHub/image/?id=${eventId}`;
}