export default function LoadingGrid() {
  return (
    <div className="grid grid-cols-cards gap-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="rounded border overflow-hidden">
          <div className="h-40 bg-muted animate-pulse" />
          <div className="p-3 space-y-2">
            <div className="h-4 w-2/3 bg-muted animate-pulse rounded" />
            <div className="h-4 w-1/2 bg-muted animate-pulse rounded" />
          </div>
        </div>
      ))}
    </div>
  )
}
