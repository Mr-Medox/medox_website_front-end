import { Navigation } from "@/components/navigation"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHeader } from "@/components/admin/admin-header"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-16">
        <div className="flex">
          <AdminSidebar />
          <div className="flex-1">
            <AdminHeader />
            <main className="p-6">
              {children}
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}
