export default function HomePage() {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="font-headline text-on-surface text-6xl font-black tracking-tighter uppercase italic">
        Dashboard
      </h1>
      <p className="font-label text-on-surface-variant text-xs font-bold tracking-[0.3em] uppercase">
        Welcome back — Peak Performance Window:{' '}
        <span className="text-secondary">Next 2 Hours</span>
      </p>
    </div>
  )
}
