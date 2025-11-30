// Utility functions and helpers
// Example: date formatting, calculations, constants, etc.

import { format } from 'date-fns'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs))
}

export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
}

export const formatDate = (date: Date): string => {
  return format(date, 'MMM dd, yyyy')
}

export const formatDateTime = (date: Date): string => {
  return format(date, 'MMM dd, yyyy HH:mm')
}

export const calculateProductivityScore = (
  focusTime: number,
  totalTime: number
): number => {
  return Math.round((focusTime / totalTime) * 100)
}

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9)
}

// Constants
export const TIMER_PRESETS = {
  POMODORO: 25 * 60,
  SHORT_BREAK: 5 * 60,
  LONG_BREAK: 15 * 60,
} as const

export const CATEGORIES = [
  { id: 'work', name: 'Work', color: '#4A90E2' },
  { id: 'study', name: 'Study', color: '#52C41A' },
  { id: 'personal', name: 'Personal', color: '#FA8C16' },
  { id: 'other', name: 'Other', color: '#9B59B6' },
] as const
