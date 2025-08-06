import { isAfter, isBefore } from 'date-fns'
import type { ViewMode } from '@/utils/calendar'
import { cn } from '@/libs/shadcn/utils'
import { CalendarUtils } from '@/utils/calendar'
import { Button } from '@/components/ui/button'

interface CalendarYearGridProps {
  date: Date
  otherDate: Date
  isLeft: boolean
  handleChangeViewMode: (
    isLeft: boolean,
    newDate: Date,
    viewMode: ViewMode,
  ) => void
}

export function CalendarYearGrid({
  date,
  otherDate,
  isLeft,
  handleChangeViewMode,
}: CalendarYearGridProps) {
  const { years } = CalendarUtils.getYearsGrid(date.getFullYear())
  const currentYear = date.getFullYear()

  return (
    <div className="grid grid-cols-4 gap-3 p-6">
      {years.map((year) => {
        const isSelected = currentYear === year
        const yearDate = new Date(year, date.getMonth(), 1)

        const isDisabled = isLeft
          ? isAfter(yearDate, otherDate)
          : isBefore(yearDate, otherDate)

        return (
          <Button
            key={year}
            variant="ghost"
            disabled={isDisabled}
            className={cn(
              'h-10 px-2 rounded-none text-sm font-medium transition-all duration-300',
              isSelected && [
                'bg-primary text-primary-foreground shadow-md shadow-primary/25',
                'hover:shadow-primary/40 hover:shadow-lg hover:ring-2 hover:ring-primary/50',
                'hover:bg-primary hover:text-primary-foreground',
              ],
              !isSelected && 'hover:bg-muted-foreground/20',
            )}
            onClick={() => {
              const newDate = new Date(year, date.getMonth(), 1)
              handleChangeViewMode(isLeft, newDate, 'months')
            }}
          >
            {year}
          </Button>
        )
      })}
    </div>
  )
}
