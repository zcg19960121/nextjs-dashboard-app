import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, GraduationCap, BookOpen, Calendar } from "lucide-react"

export default function HomePage() {
  const breadcrumbItems = [{ label: "首页" }]

  const stats = [
    {
      title: "学生总数",
      value: "1,234",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "班级数量",
      value: "36",
      icon: GraduationCap,
      color: "text-green-600",
    },
    {
      title: "课程数量",
      value: "128",
      icon: BookOpen,
      color: "text-purple-600",
    },
    {
      title: "今日考勤",
      value: "98.5%",
      icon: Calendar,
      color: "text-orange-600",
    },
  ]

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="flex-1 p-6">
          <Breadcrumb items={breadcrumbItems} />

          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#333333] mb-6">工作台概览</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <Card key={stat.title} className="bg-white border-[#E8E8E8]">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-[#333333]">{stat.title}</CardTitle>
                      <Icon className={`h-4 w-4 ${stat.color}`} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-[#333333]">{stat.value}</div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-[#E8E8E8]">
                <CardHeader>
                  <CardTitle className="text-[#333333]">最近活动</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#333333]">新增学生：张三</span>
                      <span className="text-xs text-muted-foreground">2分钟前</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#333333]">更新班级：高三(1)班</span>
                      <span className="text-xs text-muted-foreground">5分钟前</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#333333]">录入成绩：数学期中考试</span>
                      <span className="text-xs text-muted-foreground">10分钟前</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-[#E8E8E8]">
                <CardHeader>
                  <CardTitle className="text-[#333333]">待办事项</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#1890FF] rounded-full"></div>
                      <span className="text-sm text-[#333333]">审核转学申请 (3)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#FF4D4F] rounded-full"></div>
                      <span className="text-sm text-[#333333]">处理异常考勤 (2)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#52C41A] rounded-full"></div>
                      <span className="text-sm text-[#333333]">更新课程安排 (1)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
