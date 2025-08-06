import { CalendarIcon, ClockIcon, XIcon } from 'lucide-react'
import { fr } from 'date-fns/locale'
import { useEffect, useState } from 'react'
import {
  formatDuration,
  isAfter,
  isBefore,
  isSameMonth,
  setDefaultOptions,
} from 'date-fns'
import { CalendarPanel } from './calendar'
import type { Locale } from 'date-fns'
import type {
  DateRange,
  IsSelecting,
  TimeRange,
  ViewMode,
} from '@/utils/calendar'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Input } from '@/components/ui/input'
import { cn } from '@/libs/shadcn/utils'
import { CalendarUtils } from '@/utils/calendar'

interface DateRangePickerProps {
  value?: DateRange & TimeRange
  withTime?: boolean
  placeholder?: string
  className?: string
  locale?: Locale
  onChangeDate?: (value: DateRange & TimeRange) => void
}

export function DateRangePicker({
  value,
  withTime = false,
  placeholder = 'Sélectionner une plage',
  className,
  locale = fr,
  onChangeDate,
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [leftViewMode, setLeftViewMode] = useState<ViewMode>('days')
  const [rightViewMode, setRightViewMode] = useState<ViewMode>('days')
  const [leftDate, setLeftDate] = useState(new Date())
  const [rightDate, setRightDate] = useState(
    CalendarUtils.navigateMonth(new Date(), 'next'),
  )
  const [tempRange, setTempRange] = useState<DateRange & TimeRange>({})
  const [isSelecting, setIsSelecting] = useState<IsSelecting>(null)

  setDefaultOptions({ locale })

  const handleApply = () => {
    onChangeDate?.({
      ...tempRange,
      startTime: withTime ? tempRange.startTime : undefined,
      endTime: withTime ? tempRange.endTime : undefined,
    })
    setIsOpen(false)
  }

  const handleCancel = () => {
    setTempRange(value || {})
    setIsOpen(false)
  }

  const handleClear = () => {
    const clearedRange = CalendarUtils.clearRange()
    onChangeDate?.(clearedRange)
    setTempRange(clearedRange)
  }

  const handleChangeViewMode = (
    isLeft: boolean,
    newDate: Date,
    viewMode: ViewMode,
  ) => {
    const setViewMode = isLeft ? setLeftViewMode : setRightViewMode
    const setDate = isLeft ? setLeftDate : setRightDate
    const otherDate = isLeft ? rightDate : leftDate

    const wouldCollide = isLeft
      ? isSameMonth(newDate, otherDate) || isAfter(newDate, otherDate)
      : isSameMonth(newDate, otherDate) || isBefore(newDate, otherDate)

    if (!wouldCollide) {
      setViewMode(viewMode)
      setDate(newDate)
    }
  }

  useEffect(() => {
    if (isOpen) {
      setTempRange(value || {})
      setIsSelecting(null)
    }
  }, [isOpen, value])

  const hasValue = value?.from || value?.to

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            'w-full justify-between font-normal bg-gradient-to-r from-background to-accent/5',
            'border-border/50 hover:border-primary/50 transition-all duration-300',
            !hasValue && 'text-muted-foreground',
            className,
          )}
        >
          <span className="truncate">
            {CalendarUtils.formatDateRange(value || {}, placeholder)}
          </span>
          <div className="flex items-center gap-1">
            <div
              role="button"
              onClick={(e) => {
                e.stopPropagation()
                handleClear()
              }}
              className={cn(
                'flex items-center justify-center h-6 w-6 p-2',
                'text-muted-foreground hover:bg-foreground/5',
                'opacity-0 rounded-xs',
                hasValue && 'opacity-100',
              )}
              title="Effacer la sélection"
            >
              <XIcon className="h-3 w-3" />
            </div>
            <div className="flex items-center justify-center p-1 hover:bg-foreground/5">
              <CalendarIcon className="h-4 w-4 shrink-0 opacity-50" />
            </div>
          </div>
        </Button>
      </PopoverTrigger>

      <PopoverContent
        className="w-auto p-0 bg-background/95 backdrop-blur-xl border-border/50 shadow-2xl"
        align="start"
        sideOffset={8}
      >
        <div className="py-4">
          {/* Date Range Display */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-evenly text-muted-foreground ">
              <span className="font-medium max-w-32 truncate">
                {tempRange.from
                  ? CalendarUtils.formatDate(tempRange.from)
                  : 'Date de début'}
              </span>
              <span className="text-lg">→</span>
              <span className="font-medium max-w-32 truncate">
                {tempRange.to
                  ? CalendarUtils.formatDate(tempRange.to)
                  : 'Date de fin'}
              </span>
            </div>
            <div
              className={cn(
                'text-sm text-muted-foreground',
                tempRange.from && tempRange.to && 'font-medium text-blue-500',
              )}
            >
              {tempRange.from && tempRange.to
                ? formatDuration({
                    days: CalendarUtils.calculateDaysDifference(
                      tempRange.from,
                      tempRange.to,
                    ),
                  })
                : 'Sélectionnez une plage de dates'}
            </div>
          </div>

          {/* Calendar Panels */}
          <div className="flex items-center">
            <CalendarPanel
              isLeft={true}
              date={leftDate}
              otherDate={rightDate}
              viewMode={leftViewMode}
              tempRange={tempRange}
              isSelecting={isSelecting}
              setTempRange={setTempRange}
              setIsSelecting={setIsSelecting}
              handleChangeViewMode={handleChangeViewMode}
            />
            <CalendarPanel
              isLeft={false}
              date={rightDate}
              otherDate={leftDate}
              viewMode={rightViewMode}
              tempRange={tempRange}
              isSelecting={isSelecting}
              setTempRange={setTempRange}
              setIsSelecting={setIsSelecting}
              handleChangeViewMode={handleChangeViewMode}
            />
          </div>

          {/* Time Selection */}
          {withTime && (
            <div className="flex items-center gap-4 p-4 bg-accent/10 rounded-xl border border-border/50">
              <div className="flex items-center gap-2 flex-1">
                <ClockIcon className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs font-medium">Heure de début</span>
                <Input
                  type="time"
                  value={tempRange.startTime || ''}
                  onChange={(e) =>
                    setTempRange({ ...tempRange, startTime: e.target.value })
                  }
                  className="w-32 bg-background/50"
                />
              </div>
              <div className="flex items-center gap-2 flex-1">
                <ClockIcon className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs font-medium">Heure de fin</span>
                <Input
                  type="time"
                  value={tempRange.endTime || ''}
                  onChange={(e) =>
                    setTempRange({ ...tempRange, endTime: e.target.value })
                  }
                  className="w-32 bg-background/50"
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 p-4 !pb-0 border-t border-border/50">
            <Button
              variant="outline"
              onClick={handleCancel}
              className="hover:bg-accent/20 bg-transparent"
            >
              Annuler
            </Button>
            <Button
              onClick={handleApply}
              disabled={!tempRange.from || !tempRange.to}
              className={cn(
                'bg-primary text-primary-foreground shadow-md shadow-primary/25',
              )}
            >
              Appliquer
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
