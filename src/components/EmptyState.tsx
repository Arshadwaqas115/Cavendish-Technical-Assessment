export default function EmptyState({ message = 'No cocktails found.' }: { message?: string }) {
  return (
    <div className="text-center py-16 opacity-80">
      <p>{message}</p>
    </div>
  )
}
