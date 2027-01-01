import { Alert, Button } from "@chriscorbell/motif";

export function LoadError({
  title,
  message,
  retry,
}: {
  title: string;
  message: string;
  retry: () => Promise<void>;
}) {
  return (
    <Alert className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <strong>{title}</strong>
        <p className="text-foreground">{message}</p>
      </div>
      <Button variant="secondary" onClick={() => void retry()}>
        Try again
      </Button>
    </Alert>
  );
}
