import { isAfter, isBefore, isSameMonth } from 'date-fns'
import type { ViewMode } from '@/utils/calendar'
import { cn } from '@/libs/shadcn/utils'
import { CalendarUtils } from '@/utils/calendar'
import { Button } from '@/components/ui/button'

interface CalendarMonthGridProps {
  date: Date
  otherDate: Date
  isLeft: boolean
  handleChangeViewMode: (
    isLeft: boolean,
    newDate: Date,
    viewMode: ViewMode,
  ) => void
}

export function CalendarMonthGrid({
  date,
  otherDate,
  isLeft,
  handleChangeViewMode,
}: CalendarMonthGridProps) {
  const months = CalendarUtils.getMonths(date.getFullYear()).map((month) => ({
    ...month,
    isSelected: date.getMonth() === month.index,
  }))

  return (
    <div className="grid grid-cols-4 gap-3 p-6">
      {months.map((month) => {
        const monthDate = new Date(date.getFullYear(), month.index, 1)

        const isDisabled = isLeft
          ? isSameMonth(monthDate, otherDate) || isAfter(monthDate, otherDate)
          : isSameMonth(monthDate, otherDate) || isBefore(monthDate, otherDate)

        return (
          <Button
            key={month.index}
            variant="ghost"
            disabled={isDisabled}
            className={cn(
              'h-10 px-2 rounded-none text-sm font-medium transition-all duration-300',
              month.isSelected && [
                'bg-primary text-primary-foreground shadow-md shadow-primary/25',
                'hover:shadow-primary/40 hover:shadow-lg hover:ring-2 hover:ring-primary/50',
                'hover:bg-primary hover:text-primary-foreground',
              ],
              !month.isSelected && 'hover:bg-muted-foreground/20',
            )}
            onClick={() => {
              const newDate = new Date(date.getFullYear(), month.index, 1)
              handleChangeViewMode(isLeft, newDate, 'days')
            }}
          >
            {month.name}
          </Button>
        )
      })}
    </div>
  )
}
