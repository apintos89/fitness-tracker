'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navItems } from './nav-items'
import { cn } from '@/lib/utils'

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="border-primary/10 bg-background fixed top-0 left-0 z-40 flex h-screen w-64 flex-col border-r shadow-[4px_0_24px_rgba(0,0,0,0.5)]">
      <div className="px-8 pt-8 pb-6">
        <p className="font-headline text-primary text-2xl font-black tracking-tighter italic">
          KINETIC
        </p>
        <p className="font-label text-on-surface-variant mt-1 text-[10px] font-bold tracking-[0.2em] uppercase">
          Elite Status
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'font-label flex items-center gap-4 px-6 py-4 text-xs font-bold tracking-widest uppercase transition-all duration-200',
                isActive
                  ? 'border-primary from-primary/10 text-primary border-r-4 bg-gradient-to-r to-transparent'
                  : 'text-on-surface-variant hover:bg-primary/5 hover:text-on-surface'
              )}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-6">
        <button className="bg-primary font-label text-primary-foreground w-full rounded-lg py-4 text-xs font-black tracking-widest uppercase shadow-[0_0_20px_rgba(222,142,255,0.3)] transition-all hover:brightness-110 active:scale-95">
          Start Session
        </button>
      </div>
    </aside>
  )
}
