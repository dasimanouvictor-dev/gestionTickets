import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

export default function EmployeeLayout() {
  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">

      <Sidebar />

      <main className="min-w-0 flex-1 p-5 md:p-7">
        <Outlet />
      </main>

    </div>
  )
}