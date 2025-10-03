import { AlertCircle, Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = "Loading..." }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-32 space-y-4">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  );
}

interface ErrorStateProps {
  message?: string;
  retry?: () => void;
}

export function ErrorState({ 
  message = "Something went wrong.", 
  retry 
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-32 space-y-4">
      <AlertCircle className="h-8 w-8 text-destructive" />
      <div className="text-center">
        <p className="text-sm text-muted-foreground">{message}</p>
        {retry && (
          <button
            onClick={retry}
            className="text-sm text-primary hover:underline mt-2"
          >
            Try again
          </button>
        )}
      </div>
    </div>
  );
}