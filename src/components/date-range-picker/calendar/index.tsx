import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from 'lucide-react'
import { isAfter, isBefore, isSameMonth } from 'date-fns'
import { CalendarYearGrid } from './year-grid'
import { CalendarMonthGrid } from './month-grid'
import { CalendarDayGrid } from './day-grid'
import type { IsSelecting, ViewMode } from '@/utils/calendar'
import { Button } from '@/components/ui/button'
import { CalendarUtils } from '@/utils/calendar'
import { cn } from '@/libs/shadcn/utils'

interface CalendarPanelProps {
  isLeft: boolean
  date: Date
  otherDate: Date
  viewMode: ViewMode
  tempRange: { from?: Date; to?: Date }
  isSelecting: IsSelecting
  setTempRange: (range: { from?: Date; to?: Date }) => void
  setIsSelecting: (selecting: IsSelecting) => void
  handleChangeViewMode: (
    isLeft: boolean,
    newDate: Date,
    viewMode: ViewMode,
  ) => void
}

export function CalendarPanel({
  isLeft,
  date,
  otherDate,
  viewMode,
  tempRange,
  isSelecting,
  setTempRange,
  setIsSelecting,
  handleChangeViewMode,
}: CalendarPanelProps) {
  const handleNavigation = (
    direction: 'prev' | 'next',
    type: 'normal' | 'fast',
  ) => {
    let newDate: Date

    if (type === 'fast') {
      // Fast navigation (double arrows)
      switch (viewMode) {
        case 'days':
          newDate = CalendarUtils.navigateYear(date, direction)
          handleChangeViewMode(isLeft, newDate, viewMode)
          break
        case 'months':
          newDate = CalendarUtils.navigateDecade(date, direction)
          handleChangeViewMode(isLeft, newDate, viewMode)
          break
        default:
          newDate = CalendarUtils.navigateCentury(date, direction)
          handleChangeViewMode(isLeft, newDate, viewMode)
      }
    } else {
      // Normal navigation (single arrows)
      switch (viewMode) {
        case 'days':
          newDate = CalendarUtils.navigateMonth(date, direction)
          handleChangeViewMode(isLeft, newDate, viewMode)
          break
        case 'months':
          newDate = CalendarUtils.navigateYear(date, direction)
          handleChangeViewMode(isLeft, newDate, viewMode)
          break
        default:
          newDate = CalendarUtils.navigateDecade(date, direction)
          handleChangeViewMode(isLeft, newDate, viewMode)
      }
    }
  }

  const getNavigationTitle = (
    direction: 'prev' | 'next',
    type: 'normal' | 'fast',
  ) => {
    const prefix = direction === 'prev' ? 'Précédent' : 'Suivant'

    if (type === 'fast') {
      if (viewMode === 'days') return `${prefix}e année`
      if (viewMode === 'months') return `${prefix}e décennie`
      return `${prefix} siècle`
    } else {
      if (viewMode === 'days') return `${prefix} mois`
      if (viewMode === 'months') return `${prefix}e année`
      return `${prefix}e décennie`
    }
  }

  const canNavigatePrev = (direction: 'prev', type: 'normal' | 'fast') => {
    let testDate: Date
    if (type === 'fast') {
      if (viewMode === 'days') {
        testDate = CalendarUtils.navigateYear(date, direction)
      } else if (viewMode === 'months') {
        testDate = CalendarUtils.navigateDecade(date, direction)
      } else {
        testDate = CalendarUtils.navigateCentury(date, direction)
      }
    } else {
      if (viewMode === 'days') {
        testDate = CalendarUtils.navigateMonth(date, direction)
      } else if (viewMode === 'months') {
        testDate = CalendarUtils.navigateYear(date, direction)
      } else {
        testDate = CalendarUtils.navigateDecade(date, direction)
      }
    }

    return isLeft
      ? !(isSameMonth(testDate, otherDate) || isAfter(testDate, otherDate))
      : !(isSameMonth(testDate, otherDate) || isBefore(testDate, otherDate))
  }

  const canNavigateNext = (direction: 'next', type: 'normal' | 'fast') => {
    let testDate: Date

    if (type === 'fast') {
      switch (viewMode) {
        case 'days':
          testDate = CalendarUtils.navigateYear(date, direction)
          break
        case 'months':
          testDate = CalendarUtils.navigateDecade(date, direction)
          break
        default:
          testDate = CalendarUtils.navigateCentury(date, direction)
      }
    } else {
      switch (viewMode) {
        case 'days':
          testDate = CalendarUtils.navigateMonth(date, direction)
          break
        case 'months':
          testDate = CalendarUtils.navigateYear(date, direction)
          break
        default:
          testDate = CalendarUtils.navigateDecade(date, direction)
      }
    }

    return isLeft
      ? !(isSameMonth(testDate, otherDate) || isAfter(testDate, otherDate))
      : !(isSameMonth(testDate, otherDate) || isBefore(testDate, otherDate))
  }

  return (
    <div
      className={cn(
        'relative bg-gradient-to-br from-background to-accent/5 backdrop-blur-sm',
        'h-80',
      )}
      data-calendar="panel"
    >
      {/* Header */}
      <div
        className={cn(
          'flex items-center justify-between gap-1 p-4 w-[18rem]',
          'border-b border-border/50',
        )}
        data-calendar="header"
      >
        <div className="flex items-center">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleNavigation('prev', 'fast')}
            disabled={!canNavigatePrev('prev', 'fast')}
            className="h-8 w-8 p-0 hover:bg-muted"
            title={getNavigationTitle('prev', 'fast')}
          >
            <ChevronsLeftIcon className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleNavigation('prev', 'normal')}
            disabled={!canNavigatePrev('prev', 'normal')}
            className="h-8 w-8 p-0 hover:bg-muted"
            title={getNavigationTitle('prev', 'normal')}
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </Button>
        </div>

        <button
          className={cn(
            'text-sm font-semibold hover:bg-muted px-2 py-1 rounded-sm',
            'transition-all duration-200 ease-in-out max-w-32',
          )}
          onClick={() => {
            if (viewMode === 'days')
              handleChangeViewMode(isLeft, date, 'months')
            else if (viewMode === 'months')
              handleChangeViewMode(isLeft, date, 'years')
          }}
        >
          <span className="truncate">
            {CalendarUtils.getHeaderText(date, viewMode)}
          </span>
        </button>

        <div className="flex items-center">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleNavigation('next', 'normal')}
            disabled={!canNavigateNext('next', 'normal')}
            className="h-8 w-8 p-0 hover:bg-muted"
            title={getNavigationTitle('next', 'normal')}
          >
            <ChevronRightIcon className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleNavigation('next', 'fast')}
            disabled={!canNavigateNext('next', 'fast')}
            className="h-8 w-8 p-0 hover:bg-muted"
            title={getNavigationTitle('next', 'fast')}
          >
            <ChevronsRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Content with slide animation */}
      <div
        className={cn(
          'relative flex flex-col items-center overflow-hidden',
          isLeft && 'border-r',
        )}
        data-calendar="day"
      >
        <div
          className={cn(
            'flex flex-col items-center justify-start h-64 w-64',
            'transition-all duration-500 ease-in-out',
            viewMode === 'days'
              ? 'calendar-content-out'
              : 'calendar-content-in',
          )}
        >
          <CalendarDayGrid
            date={date}
            tempRange={tempRange}
            isSelecting={isSelecting}
            setTempRange={setTempRange}
            setIsSelecting={setIsSelecting}
          />
        </div>

        <div
          className={cn(
            'transition-all duration-500 ease-in-out',
            viewMode === 'months'
              ? 'calendar-content-out'
              : 'calendar-content-in',
          )}
        >
          <CalendarMonthGrid
            date={date}
            isLeft={isLeft}
            otherDate={otherDate}
            handleChangeViewMode={handleChangeViewMode}
          />
        </div>

        <div
          className={cn(
            'transition-all duration-500 ease-in-out',
            viewMode === 'years'
              ? 'calendar-content-out'
              : 'calendar-content-in',
          )}
        >
          <CalendarYearGrid
            date={date}
            isLeft={isLeft}
            otherDate={otherDate}
            handleChangeViewMode={handleChangeViewMode}
          />
        </div>
      </div>
    </div>
  )
}
