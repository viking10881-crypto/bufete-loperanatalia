import { startOfToday } from 'date-fns'
import { es } from 'react-day-picker/locale'
import { Check, MapPin, Video } from 'lucide-react'
import { Calendar } from '@/components/ui/calendar'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Label } from '@/components/ui/label'
import { services } from '../../data/mockData'
import { serviceIcon } from '../../data/serviceIcons'
import { formatCOP, formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'

const TIMES = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:30']

const optionCard =
  'relative flex cursor-pointer items-start gap-3 rounded-lg border bg-card p-4 text-left transition-all hover:border-ink/30 has-data-checked:border-brass has-data-checked:bg-brass/5 has-data-checked:ring-1 has-data-checked:ring-brass has-focus-visible:ring-2 has-focus-visible:ring-ring/50'

export function ServicePicker({ value, onChange }) {
  return (
    <RadioGroup value={value} onValueChange={onChange} className="grid gap-3 sm:grid-cols-2" aria-label="Área de práctica">
      {services.map((s) => {
        const Icon = serviceIcon(s.id)
        return (
          <label key={s.id} className={optionCard}>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-brass/15 text-brass-dark">
              <Icon className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-base leading-snug">{s.name}</span>
              <span className="mt-1 block font-mono text-xs text-muted-foreground">
                {formatCOP(s.price)} · {s.duration}
              </span>
            </span>
            <RadioGroupItem value={s.id} className="mt-1" />
          </label>
        )
      })}
    </RadioGroup>
  )
}

const MODALITIES = [
  { value: 'virtual', label: 'Videollamada', hint: 'Google Meet, enlace en su portal', icon: Video },
  { value: 'presencial', label: 'Presencial', hint: 'En la oficina, Medellín', icon: MapPin },
]

export function ModalityPicker({ value, onChange }) {
  return (
    <RadioGroup value={value} onValueChange={onChange} className="grid gap-3 sm:grid-cols-2" aria-label="Modalidad">
      {MODALITIES.map(({ value: v, label, hint, icon: Icon }) => (
        <label key={v} className={optionCard}>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary">
            <Icon className="size-4" />
          </span>
          <span className="flex-1">
            <span className="block text-sm font-medium">{label}</span>
            <span className="block text-xs text-muted-foreground">{hint}</span>
          </span>
          <RadioGroupItem value={v} className="mt-1" />
        </label>
      ))}
    </RadioGroup>
  )
}

export function DateTimePicker({ date, onDateChange, time, onTimeChange }) {
  return (
    <div className="grid gap-6 md:grid-cols-[auto_1fr]">
      <div className="space-y-2">
        <Label>Fecha</Label>
        <div className="w-fit rounded-lg border bg-card p-1">
          <Calendar
            mode="single"
            locale={es}
            selected={date}
            onSelect={onDateChange}
            disabled={[{ before: startOfToday() }, { dayOfWeek: [0] }]}
            startMonth={startOfToday()}
            className="bg-transparent [--cell-size:--spacing(9)]"
          />
        </div>
        <p className="text-xs text-muted-foreground">Atención de lunes a sábado.</p>
      </div>
      <div className="space-y-2">
        <Label>Hora disponible</Label>
        {date ? (
          <>
            <p className="text-xs text-muted-foreground">{formatDate(date, "EEEE d 'de' MMMM")}</p>
            <ToggleGroup
              value={time ? [time] : []}
              onValueChange={(v) => onTimeChange(v[0] ?? '')}
              className="grid w-full grid-cols-3 gap-2"
              spacing={2}
              aria-label="Hora"
            >
              {TIMES.map((t) => (
                <ToggleGroupItem
                  key={t}
                  value={t}
                  variant="outline"
                  className={cn(
                    'h-10 w-full font-mono text-sm',
                    'data-pressed:border-brass data-pressed:bg-brass/10 data-pressed:text-ink'
                  )}
                >
                  {time === t && <Check className="text-brass-dark" />}
                  {t}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </>
        ) : (
          <div className="flex h-32 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
            Elija primero una fecha en el calendario.
          </div>
        )}
      </div>
    </div>
  )
}
