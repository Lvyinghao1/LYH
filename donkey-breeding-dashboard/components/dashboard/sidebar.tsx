"use client"

import { cn } from "@/lib/utils"
import { useNavigation, type PageId } from "./navigation-context"
import {
  LayoutDashboard,
  Database,
  TrendingUp,
  ShieldCheck,
  FileText,
  UserCog,
  ClipboardList,
  Settings,
} from "lucide-react"

const mainNavItems: { id: PageId; title: string; icon: typeof LayoutDashboard; subtext: string | null }[] = [
  {
    id: "dashboard",
    title: "工作台",
    icon: LayoutDashboard,
    subtext: null,
  },
  {
    id: "herd-registry",
    title: "种驴档案",
    icon: Database,
    subtext: "品种、血缘、基础信息",
  },
  {
    id: "production",
    title: "生产性能",
    icon: TrendingUp,
    subtext: "配种、产驹、奶量记录",
  },
  {
    id: "disease",
    title: "疫病防治",
    icon: ShieldCheck,
    subtext: "检测、防疫、隔离",
  },
  {
    id: "archives",
    title: "档案管理",
    icon: FileText,
    subtext: "电子档案、定期抽查",
  },
]

const adminNavItems: { id: PageId; title: string; icon: typeof LayoutDashboard }[] = [
  {
    id: "user-admin",
    title: "用户权限管理",
    icon: UserCog,
  },
  {
    id: "operation-logs",
    title: "数据操作日志",
    icon: ClipboardList,
  },
]

export function DashboardSidebar() {
  const { activePage, setActivePage } = useNavigation()

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar text-sidebar-foreground">
      <div className="flex h-full flex-col">
        {/* Logo Section */}
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
            <Database className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">毛驴育种</span>
            <span className="text-xs text-sidebar-foreground/70">管理系统</span>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
          {mainNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={cn(
                "flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left transition-colors",
                activePage === item.id
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "hover:bg-sidebar-accent/50"
              )}
            >
              <item.icon className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="flex flex-col">
                <span className="text-sm font-medium">{item.title}</span>
                {item.subtext && (
                  <span className="text-xs text-sidebar-foreground/60">
                    {item.subtext}
                  </span>
                )}
              </div>
            </button>
          ))}

          {/* System Admin Section */}
          <div className="pt-4">
            <div className="flex items-center gap-2 px-3 py-2">
              <Settings className="h-4 w-4 text-sidebar-foreground/50" />
              <span className="text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/50">
                系统管理
              </span>
            </div>
            {adminNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                  activePage === item.id
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "hover:bg-sidebar-accent/50"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                <span className="text-sm font-medium">{item.title}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <div className="text-xs text-sidebar-foreground/50">
            © 2024 毛驴育种管理系统
          </div>
        </div>
      </div>
    </aside>
  )
}
