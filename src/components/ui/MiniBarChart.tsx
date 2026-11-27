interface MiniBarChartProps {
  data: { label: string; value: number }[]
  barClassName?: string
}

export function MiniBarChart({ data, barClassName = 'bg-accent' }: MiniBarChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1)

  return (
    <div className="flex h-40 items-end justify-between gap-2 pt-4">
      {data.map((item) => (
        <div key={item.label} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex h-32 w-full items-end justify-center">
            <div
              className={`w-full max-w-[2.5rem] rounded-t-md opacity-90 transition-all ${barClassName}`}
              style={{ height: `${(item.value / max) * 100}%`, minHeight: '4px' }}
              title={`${item.label}: ${item.value}`}
            />
          </div>
          <span className="text-xs text-zinc-500">{item.label}</span>
        </div>
      ))}
    </div>
  )
}
