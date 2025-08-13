import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

export default function ErrorState({ message = 'Something went wrong' }: { message?: string }) {
  return (
    <Alert variant="destructive">
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  )
}
