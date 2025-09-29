import { Bell } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="h-[60px] bg-[#2D3436] text-white flex items-center justify-between px-6">
      <div className="flex items-center">
        <h1 className="text-xl font-semibold">学籍管理系统</h1>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
          <Bell className="h-5 w-5" />
        </Button>

        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/diverse-user-avatars.png" />
            <AvatarFallback>管理员</AvatarFallback>
          </Avatar>
          <span className="text-sm">管理员</span>
        </div>
      </div>
    </header>
  )
}
