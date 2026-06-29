export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-accent/60 sm:w-20" />
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-accent">
        <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="currentColor" />
      </svg>
      <span className="h-px w-12 bg-accent/60 sm:w-20" />
    </div>
  )
}
