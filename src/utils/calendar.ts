import {
  addDays,
  addMonths,
  addYears,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isToday,
  isWithinInterval,
  startOfMonth,
  startOfWeek,
  subMonths,
  subYears,
} from 'date-fns'

export interface DateRange {
  from?: Date
  to?: Date
}

export interface TimeRange {
  startTime?: string
  endTime?: string
}

export type ViewMode = 'days' | 'months' | 'years'
export type IsSelecting = 'start' | 'end' | null

export const CalendarUtils = {
  formatDate(date: Date, pattern = 'MMM d, yyyy'): string {
    return format(date, pattern)
  },

  formatDateRange(range: DateRange & TimeRange, placeholder: string): string {
    if (!range.from && !range.to) return placeholder

    const from = range.from ? this.formatDate(range.from) : 'Date de début'
    const to = range.to ? this.formatDate(range.to) : 'Date de fin'

    if (range.startTime || range.endTime) {
      return `${from} ${range.startTime || ''} → ${to} ${range.endTime || ''}`
    }

    return `${from} → ${to}`
  },

  // Date comparison utilities
  isDateInRange(date: Date, range: DateRange): boolean {
    if (!range.from || !range.to) return false
    return isWithinInterval(date, { start: range.from, end: range.to })
  },

  isDateSelected(date: Date, range: DateRange): boolean {
    return ((range.from && isSameDay(date, range.from)) ||
      (range.to && isSameDay(date, range.to))) as boolean
  },

  isDateToday(date: Date): boolean {
    return isToday(date)
  },

  // Calendar grid utilities
  getCalendarDays(date: Date): Array<Date> {
    const monthStart = startOfMonth(date)
    const monthEnd = endOfMonth(date)
    const calendarStart = startOfWeek(monthStart)
    const calendarEnd = endOfWeek(monthEnd)

    return eachDayOfInterval({ start: calendarStart, end: calendarEnd })
  },

  getWeekDays(): Array<string> {
    const calendarStart = startOfWeek(new Date())
    return Array.from({ length: 7 }, (_, i) => {
      const day = addDays(calendarStart, i)
      return format(day, 'EEEEEE')
    })
  },

  getMonths(
    year: number,
  ): Array<{ index: number; name: string; isSelected: boolean }> {
    return Array.from({ length: 12 }, (_, i) => {
      const monthDate = new Date(year, i, 1)
      return {
        index: i,
        name: format(monthDate, 'MMM'),
        isSelected: false, // Will be set by component
      }
    })
  },

  getYearsGrid(currentYear: number): {
    years: Array<number>
    startYear: number
    endYear: number
  } {
    const startYear = Math.floor(currentYear / 10) * 10
    const years = Array.from({ length: 12 }, (_, i) => startYear + i)

    return {
      years,
      startYear: years[0],
      endYear: years[years.length - 1],
    }
  },

  // Navigation utilities
  navigateMonth(date: Date, direction: 'prev' | 'next'): Date {
    return direction === 'prev' ? subMonths(date, 1) : addMonths(date, 1)
  },

  navigateYear(date: Date, direction: 'prev' | 'next'): Date {
    return direction === 'prev' ? subYears(date, 1) : addYears(date, 1)
  },

  navigateDecade(date: Date, direction: 'prev' | 'next'): Date {
    return direction === 'prev' ? subYears(date, 10) : addYears(date, 10)
  },

  navigateCentury(date: Date, direction: 'prev' | 'next'): Date {
    return direction === 'prev' ? subYears(date, 100) : addYears(date, 100)
  },

  // Header text utilities
  getHeaderText(date: Date, viewMode: ViewMode): string {
    switch (viewMode) {
      case 'days':
        return format(date, 'MMMM yyyy')
      case 'months':
        return format(date, 'yyyy')
      case 'years': {
        const { startYear, endYear } = this.getYearsGrid(date.getFullYear())
        return `${startYear} - ${endYear}`
      }
      default:
        return ''
    }
  },

  // Date range utilities
  calculateDaysDifference(from: Date, to: Date): number {
    return Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24))
  },

  updateDateRange(
    currentRange: DateRange,
    newDate: Date,
    isSelecting: 'start' | 'end' | null,
  ): { range: DateRange; nextSelecting: 'start' | 'end' | null } {
    if (!isSelecting) {
      return {
        range: { from: newDate, to: undefined },
        nextSelecting: 'end',
      }
    }

    if (isSelecting === 'end') {
      if (newDate < currentRange.from!) {
        return {
          range: { from: newDate, to: currentRange.from },
          nextSelecting: null,
        }
      } else {
        return {
          range: { ...currentRange, to: newDate },
          nextSelecting: null,
        }
      }
    }

    return { range: currentRange, nextSelecting: isSelecting }
  },

  // Validation utilities
  isCurrentMonth(date: Date, referenceDate: Date): boolean {
    return date.getMonth() === referenceDate.getMonth()
  },

  clearRange(): DateRange & TimeRange {
    return {
      from: undefined,
      to: undefined,
      startTime: undefined,
      endTime: undefined,
    }
  },
}
