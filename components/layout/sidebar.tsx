"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Users, GraduationCap, BookOpen, Calendar, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const menuItems = [
  {
    title: "首页/工作台",
    href: "/",
    icon: Home,
  },
  {
    title: "学生信息管理",
    href: "/students",
    icon: Users,
  },
  {
    title: "班级管理",
    href: "/classes",
    icon: GraduationCap,
  },
  {
    title: "成绩管理",
    href: "/grades",
    icon: BookOpen,
  },
  {
    title: "考勤管理",
    href: "/attendance",
    icon: Calendar,
  },
  {
    title: "系统设置",
    href: "/settings",
    icon: Settings,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-[#2D3436] text-white min-h-screen">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                    "hover:bg-[#1890FF] hover:text-white",
                    isActive && "bg-[#1890FF] text-white",
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.title}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
