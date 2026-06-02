import TopBar from '@/components/layout/TopBar'
import BottomNav from '@/components/layout/BottomNav'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app">
      <TopBar />
      <main>{children}</main>
      <BottomNav />
    </div>
  )
}
