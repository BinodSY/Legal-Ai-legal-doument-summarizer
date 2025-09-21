import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  //nothing special, just a shorthand for clsx + twMerge
  return twMerge(clsx(inputs))  
}
