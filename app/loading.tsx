export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="wrap flex min-h-[60svh] items-center py-24"
    >
      <p className="meta text-graphite">Loading</p>
      <span className="sr-only">Page loading</span>
    </div>
  );
}
