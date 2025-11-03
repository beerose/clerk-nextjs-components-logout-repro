export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex items-center gap-3 rounded-md border bg-card text-card-foreground px-4 py-3 text-sm">
        <span className="inline-block rounded bg-muted px-2 py-0.5 font-mono">
          404
        </span>

        <span>This page could not be found.</span>
      </div>
    </div>
  );
}
