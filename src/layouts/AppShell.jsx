import { Outlet } from 'react-router-dom'
import TopNav from '../components/navigation/TopNav'
import CyberBackground from '../components/animations/CyberBackground'
import '../styles/AppShell.css'

export default function AppShell() {
  return (
    <div className="ns-app-shell">
      <CyberBackground />
      <TopNav />
      <main className="ns-main-content">
        <Outlet />
      </main>
    </div>
  )
}

