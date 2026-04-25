import { Sidebar } from './sidebar'
import { Header } from './header'

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background min-h-screen">
      <Sidebar />
      <div className="ml-64">
        <Header />
        <main className="p-10 pt-16">{children}</main>
      </div>
    </div>
  )
}
