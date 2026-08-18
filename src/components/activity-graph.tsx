import { activity, ui } from '@/data/portfolio'
import { cn } from '@/lib/utils'

const LEVELS = ['bg-rule', 'bg-signal/30', 'bg-signal/50', 'bg-signal/75', 'bg-signal']
const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

function levelOf(count: number) {
  if (count <= 0) return 0
  if (count <= 1) return 1
  if (count <= 2) return 2
  if (count <= 3) return 3
  return 4
}

export function ActivityGraph() {
  const start = new Date(`${activity.start}T00:00:00`)
  const weekCount = Math.ceil(activity.days.length / 7)

  const dateAt = (index: number) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    return date
  }

  const monthLabels = Array.from({ length: weekCount }, (_, week) => {
    const first = dateAt(week * 7)
    const previous = week === 0 ? null : dateAt((week - 1) * 7)
    const changed = !previous || previous.getMonth() !== first.getMonth()
    return changed && first.getFullYear() === activity.year ? MONTHS[first.getMonth()] : null
  })

  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <p className="font-mono text-mono text-ink">
          <span className="tabular-nums">{activity.total}</span> {ui.labels.contributions} {activity.year}
        </p>
        <p className="flex flex-wrap items-center gap-x-2 font-mono text-micro text-muted">
          {activity.sources.map((source, index) => (
            <span key={source.label} className="flex items-center gap-2">
              {index > 0 && <span className="text-rule-strong">·</span>}
              {source.label} <span className="tabular-nums text-ink-soft">{source.count}</span>
            </span>
          ))}
        </p>
      </div>

      <div className="mt-5 overflow-x-auto pb-2">
        <div className="min-w-[44rem]">
          <div className="mb-1.5 grid auto-cols-fr grid-flow-col gap-[3px]">
            {monthLabels.map((label, week) => (
              <span key={week} className="font-mono text-micro text-faint">
                {label && <span className="block w-8">{label}</span>}
              </span>
            ))}
          </div>

          <div className="grid auto-cols-fr grid-flow-col grid-rows-7 gap-[3px]">
            {activity.days.map((count, index) => {
              const date = dateAt(index)
              const outside = date.getFullYear() !== activity.year
              return (
                <span
                  key={index}
                  title={
                    outside
                      ? undefined
                      : `${count} · ${date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}`
                  }
                  className={cn('aspect-square rounded-[2px]', outside ? 'opacity-0' : LEVELS[levelOf(count)])}
                />
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-micro text-faint">
        <span>{activity.legend.less}</span>
        {LEVELS.map((level) => (
          <span key={level} className={cn('size-[11px] rounded-[2px]', level)} />
        ))}
        <span>{activity.legend.more}</span>
      </div>
    </div>
  )
}
