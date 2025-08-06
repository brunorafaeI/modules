import { format, isValid } from 'date-fns'
import { CalendarIcon, XIcon } from 'lucide-react'
import { cn } from '@/libs/shadcn/utils'

interface DatePickerButtonProps {
  initialValue?: Date
  hasDateValue: boolean
  setHasDateValue: (value: boolean) => void
  onUpdateDate: () => void
}

export default function DatePickerButton({
  initialValue,
  hasDateValue,
  setHasDateValue,
  onUpdateDate,
}: DatePickerButtonProps) {
  const dateToDisplay =
    initialValue && isValid(initialValue)
      ? format(initialValue, 'PP')
      : 'Sélectionner une date'

  return (
    <div
      style={{ width: '96px' }}
      className={cn(
        'group/display-date relative flex items-center justify-center w-full h-9 px-2',
      )}
    >
      <div
        className={cn(
          'flex items-center justify-center gap-2 w-full',
          'cursor-pointer hover:bg-muted-foreground/15 rounded px-2 py-1',
          !hasDateValue && 'text-muted-foreground',
        )}
      >
        <span className="text-sm truncate">{dateToDisplay}</span>

        {hasDateValue ? (
          <div
            role="button"
            className="absolute right-4 z-10 opacity-0 group-hover/display-date:opacity-100 p-1 hover:bg-foreground/20 rounded-full"
            onClick={(event) => {
              event.stopPropagation()
              onUpdateDate()
              setHasDateValue(false)
            }}
          >
            <XIcon size={14} className="!stroke-2" />
          </div>
        ) : (
          <CalendarIcon size={16} className="shrink-0" />
        )}
      </div>

      <div className="column-resize !w-0.5 !rounded-none"></div>
    </div>
  )
}
