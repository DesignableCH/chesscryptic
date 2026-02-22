export default function HintCard({ hint, category, categoryLabel, categoryColor, attempts, wrongSquare }) {
  return (
    <div
      className="w-full max-w-[560px] min-h-[88px] flex flex-col justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-5 py-4 text-center space-y-2"
      style={{ boxShadow: 'var(--card-shadow)' }}
    >
      <p className="text-[var(--text-primary)] text-lg font-medium leading-relaxed">
        {category && categoryLabel && (
          <span
            className="font-bold mr-1.5"
            style={{ color: categoryColor?.text }}
          >
            {categoryLabel}:
          </span>
        )}
        {hint}
      </p>
      {attempts > 0 && (
        <p className="text-[var(--text-muted)] text-xs">
          {attempts} {attempts === 1 ? 'attempt' : 'attempts'} so far
        </p>
      )}
    </div>
  )
}
