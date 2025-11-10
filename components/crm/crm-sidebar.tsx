"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, MessageSquare, Calendar, Building2, FileText, Settings } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navigation = [
  { name: "Dashboard", href: "/crm", icon: LayoutDashboard },
  { name: "Leads", href: "/crm/leads", icon: Users },
  { name: "Mensagens", href: "/crm/mensagens", icon: MessageSquare, badge: 3 },
  { name: "Agendamentos", href: "/crm/agendamentos", icon: Calendar },
  { name: "Empreendimentos", href: "/crm/empreendimentos", icon: Building2 },
  { name: "Documentos", href: "/crm/documentos", icon: FileText },
  { name: "Configurações", href: "/crm/configuracoes", icon: Settings },
]

export function CRMSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rotate-45 flex items-center justify-center">
            <span className="text-white font-bold text-lg -rotate-45">F</span>
          </div>
          <div>
            <h1 className="font-bold text-gray-900">Freedom</h1>
            <p className="text-xs text-gray-500">CRM Imobiliário</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors relative",
                isActive ? "bg-red-600 text-white" : "text-gray-700 hover:bg-gray-100",
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
              {item.badge && (
                <Badge variant="destructive" className="ml-auto">
                  {item.badge}
                </Badge>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="/placeholder-user.jpg" />
            <AvatarFallback className="bg-red-600 text-white">JC</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-medium text-sm text-gray-900">João Corretor</p>
            <p className="text-xs text-gray-500">Corretor</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
