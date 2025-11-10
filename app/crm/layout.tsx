import type React from "react"
import { CRMSidebar } from "@/components/crm/crm-sidebar"

export default function CRMLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-gray-50">
      <CRMSidebar />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
