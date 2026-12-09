type Props = {
  value: number
  max: number
  label: string // read out by screen readers, e.g. "Networking progress"
}

export default function ProgressBar({ value, max, label }: Props) {
  const percent = max === 0 ? 0 : Math.round((value / max) * 100)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className="h-2 w-full rounded-full bg-gray-200"
    >
      <div className="h-2 rounded-full bg-blue-600 transition-all" style={{ width: `${percent}%` }} />
    </div>
  )
}
