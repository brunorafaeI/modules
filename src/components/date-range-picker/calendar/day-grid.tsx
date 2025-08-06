import type { IsSelecting } from '@/utils/calendar'
import { cn } from '@/libs/shadcn/utils'
import { CalendarUtils } from '@/utils/calendar'

interface CalendarDayGridProps {
  date: Date
  tempRange: { from?: Date; to?: Date }
  isSelecting: IsSelecting
  setTempRange: (range: { from?: Date; to?: Date }) => void
  setIsSelecting: (selecting: IsSelecting) => void
}

export function CalendarDayGrid({
  date,
  tempRange,
  isSelecting,
  setTempRange,
  setIsSelecting,
}: CalendarDayGridProps) {
  const handleDateClick = (day: Date) => {
    const { range, nextSelecting } = CalendarUtils.updateDateRange(
      tempRange,
      day,
      isSelecting,
    )
    setTempRange(range)
    setIsSelecting(nextSelecting)
  }

  const handleDateHover = (day: Date) => {
    if (tempRange.from && isSelecting == 'end') {
      const { range } = CalendarUtils.updateDateRange(
        tempRange,
        day,
        isSelecting,
      )

      if (range.to !== tempRange.from) {
        setTempRange(range)
      }
    }
  }
  const days = CalendarUtils.getCalendarDays(date)
  const weekDays = CalendarUtils.getWeekDays()

  return (
    <div className="grid grid-cols-7 p-4 max-w-64">
      {weekDays.map((day, index) => (
        <div
          key={index}
          className="h-8 flex items-center justify-center text-sm font-medium text-muted-foreground"
        >
          {day}
        </div>
      ))}
      {days.map((day) => {
        const isTodayDate = CalendarUtils.isDateToday(day)
        const isCurrentMonth = CalendarUtils.isCurrentMonth(day, date)
        const isSelected = CalendarUtils.isDateSelected(day, tempRange)
        const isInRange = CalendarUtils.isDateInRange(day, tempRange)

        return (
          <button
            key={day.toISOString()}
            className={cn(
              'h-8 w-8 text-sm transition-all duration-200 relative overflow-hidden',
              !isCurrentMonth && 'text-muted-foreground/50',
              isSelected && [
                'bg-primary text-primary-foreground shadow-md shadow-primary/25',
                'hover:shadow-primary/40 hover:shadow-lg hover:ring-2 hover:ring-primary/50',
              ],
              isInRange &&
                !isSelected &&
                'bg-primary/20 text-primary hover:bg-primary/30',
              isTodayDate && !isSelected && 'ring-2 ring-primary/50',
              !isSelected && !isInRange && 'hover:bg-muted-foreground/20',
            )}
            onClick={() => handleDateClick(day)}
            onMouseEnter={() => handleDateHover(day)}
            title={CalendarUtils.formatDate(day, 'PPPP')}
          >
            <span className="relative z-10">
              {CalendarUtils.formatDate(day, 'd')}
            </span>
            {isSelected && <div className="absolute inset-0 bg-primary/20" />}
          </button>
        )
      })}
    </div>
  )
}
