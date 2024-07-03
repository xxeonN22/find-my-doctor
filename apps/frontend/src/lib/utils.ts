import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const extractTime = (dateString?: string): string => {
  if (!dateString) return "00:00";
  const date = new Date(dateString);
  return date.toISOString().substring(11, 16);
};

export const timeToStringDate = (time: string): string => {
  const [hours, minutes] = time.split(":").map(Number);
  const now = new Date();
  now.setHours(hours, minutes, 0, 0);
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString();
};

export const transformTimeStampToDate = (timeStamp: string, withTime?: boolean): string => {
  const date = new Date(timeStamp);
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  const hours = String(date.getUTCHours()).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");

  if (withTime) {
    return `${day}.${month}.${year} ${hours}:${minutes}`;
  }

  return `${day}.${month}.${year}`;
};

export const adjustDateTimeZone = (date: Date) => {
  const timezoneOffset = 2 * 60 * 60 * 1000;
  const adjustedDate = new Date(date.getTime() + timezoneOffset);
  return adjustedDate;
};

type AnyObject = Record<string, any>;

export const filterEmptyAttributes = <T extends AnyObject>(obj: T): Partial<T> =>
  Object.keys(obj).reduce((acc, key) => {
    const value = obj[key as keyof T];
    if (value !== "") {
      acc[key as keyof T] = value;
    }
    return acc;
  }, {} as Partial<T>);
