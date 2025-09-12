import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getEventImageUrl(eventId: number) {
  return `https://eventhubcc.vit.ac.in/EventHub/image/?id=${eventId}`;
}
export const postRedirect = (url: string, payload: { [key: string]: string }) => {

  const form = document.createElement('form');
  form.method = 'POST';
  form.action = url;
  form.style.display = 'none'; // The user never sees this
  for (const key in payload) {
    if (payload.hasOwnProperty(key)) {
      const hiddenField = document.createElement('input');
      hiddenField.type = 'hidden';
      hiddenField.name = key;
      hiddenField.value = payload[key];
      form.appendChild(hiddenField);
    }
  }
  document.body.appendChild(form);
  form.submit();
  document.body.removeChild(form);
};