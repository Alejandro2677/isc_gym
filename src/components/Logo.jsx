export default function Logo({ className = '' }) {
  return (
    <span className={`flex items-center gap-1.5 ${className}`} aria-hidden="true">
      <span className="h-[22px] w-1.5 rounded-sm bg-bone" />
      <span className="h-8 w-2 rounded-sm bg-neon" />
      <span className="font-display text-[34px] leading-none tracking-wide text-bone">ISC</span>
      <span className="h-8 w-2 rounded-sm bg-neon" />
      <span className="h-[22px] w-1.5 rounded-sm bg-bone" />
    </span>
  )
}
