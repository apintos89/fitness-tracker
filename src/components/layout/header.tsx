export function Header() {
  return (
    <header className="border-border-subtle bg-background/80 fixed top-0 right-0 left-64 z-30 flex h-16 items-center justify-between border-b px-8 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <span className="font-label text-on-surface-variant text-xs font-bold tracking-[0.3em] uppercase">
          Status: Optimal
        </span>
        <span className="bg-secondary h-2 w-2 animate-pulse rounded-full shadow-[0_0_8px_#00d2ff]" />
      </div>

      <div className="flex items-center gap-6">
        <button className="material-symbols-outlined text-on-surface-variant hover:text-secondary transition-colors">
          settings
        </button>
        <button className="material-symbols-outlined text-on-surface-variant hover:text-secondary transition-colors">
          notifications
        </button>
        <div className="border-primary/30 bg-surface-variant h-8 w-8 overflow-hidden rounded-full border" />
      </div>
    </header>
  )
}
