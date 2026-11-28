import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function unitsToSeconds(quantity: number, unit: string) {
	const multiplierUnits: Record<string, number> = {
		"s": 1,
		"second": 1,
		"seconds": 1,
		"minute": 60,
		"minutes": 60,
		"m": 60,
		"h": 3600,
		"hour": 3600,
		"hours": 3600,
		"d": 86400,
		"day": 86400,
		"days": 86400,
		"w": 604800,
		"week": 604800,
		"weeks": 604800,
		"month": 2592000,
		"months": 2592000,
		"year": 31536000,
		"years": 31536000
	};

	let multiplier = multiplierUnits[unit.toLowerCase()];
	return (multiplier ?? NaN) * quantity;
}


export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, "child"> : T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any } ? Omit<T, "children"> : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };
