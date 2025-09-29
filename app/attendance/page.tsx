"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Calendar, Search, Download, Upload, CheckCircle, XCircle, Clock, AlertTriangle } from "lucide-react"
import { AttendanceDialog } from "@/components/attendance/attendance-dialog"

// Mock data for attendance
const mockAttendanceRecords = [
  {
    id: "1",
    date: "2024-11-28",
    studentId: "2024001",
    studentName: "张三",
    class: "高三(1)班",
    status: "出勤",
    checkInTime: "08:00",
    checkOutTime: "17:30",
    notes: "",
  },
  {
    id: "2",
    date: "2024-11-28",
    studentId: "2024002",
    studentName: "李四",
    class: "高三(1)班",
    status: "迟到",
    checkInTime: "08:15",
    checkOutTime: "17:30",
    notes: "交通堵塞",
  },
  {
    id: "3",
    date: "2024-11-28",
    studentId: "2024003",
    studentName: "王五",
    class: "高三(1)班",
    status: "请假",
    checkInTime: "",
    checkOutTime: "",
    notes: "生病请假",
  },
  {
    id: "4",
    date: "2024-11-28",
    studentId: "2024004",
    studentName: "赵六",
    class: "高三(1)班",
    status: "缺勤",
    checkInTime: "",
    checkOutTime: "",
    notes: "",
  },
]

// Mock data for attendance statistics
const mockAttendanceStats = [
  {
    class: "高三(1)班",
    totalStudents: 45,
    present: 40,
    late: 3,
    absent: 1,
    leave: 1,
    attendanceRate: 88.9,
  },
  {
    class: "高三(2)班",
    totalStudents: 48,
    present: 45,
    late: 2,
    absent: 0,
    leave: 1,
    attendanceRate: 93.8,
  },
  {
    class: "高二(1)班",
    totalStudents: 42,
    present: 39,
    late: 1,
    absent: 2,
    leave: 0,
    attendanceRate: 92.9,
  },
]

export default function AttendancePage() {
  const [activeTab, setActiveTab] = useState("daily")
  const [attendanceRecords, setAttendanceRecords] = useState(mockAttendanceRecords)
  const [selectedDate, setSelectedDate] = useState("2024-11-28")
  const [searchTerm, setSearchTerm] = useState("")
  const [classFilter, setClassFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isAttendanceDialogOpen, setIsAttendanceDialogOpen] = useState(false)

  const breadcrumbItems = [{ label: "首页", href: "/" }, { label: "考勤管理" }]

  // Filter attendance records
  const filteredRecords = attendanceRecords.filter((record) => {
    const matchesDate = record.date === selectedDate
    const matchesSearch = record.studentName.includes(searchTerm) || record.studentId.includes(searchTerm)
    const matchesClass = classFilter === "all" || record.class === classFilter
    const matchesStatus = statusFilter === "all" || record.status === statusFilter

    return matchesDate && matchesSearch && matchesClass && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "出勤":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <CheckCircle className="h-3 w-3 mr-1" />
            出勤
          </Badge>
        )
      case "迟到":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            <Clock className="h-3 w-3 mr-1" />
            迟到
          </Badge>
        )
      case "请假":
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
            <Calendar className="h-3 w-3 mr-1" />
            请假
          </Badge>
        )
      case "缺勤":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            <XCircle className="h-3 w-3 mr-1" />
            缺勤
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getAttendanceRateBadge = (rate: number) => {
    if (rate >= 95) {
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{rate}%</Badge>
    } else if (rate >= 90) {
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{rate}%</Badge>
    } else {
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{rate}%</Badge>
    }
  }

  const handleTakeAttendance = () => {
    setIsAttendanceDialogOpen(true)
  }

  // Calculate today's statistics
  const todayStats = {
    total: filteredRecords.length,
    present: filteredRecords.filter((r) => r.status === "出勤").length,
    late: filteredRecords.filter((r) => r.status === "迟到").length,
    absent: filteredRecords.filter((r) => r.status === "缺勤").length,
    leave: filteredRecords.filter((r) => r.status === "请假").length,
  }

  const attendanceRate = todayStats.total > 0 ? ((todayStats.present / todayStats.total) * 100).toFixed(1) : "0.0"

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="flex-1 p-6">
          <Breadcrumb items={breadcrumbItems} />

          <Card className="bg-white border-[#E8E8E8]">
            <CardHeader>
              <CardTitle className="text-[#333333]">考勤管理</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="daily">日常考勤</TabsTrigger>
                  <TabsTrigger value="statistics">考勤统计</TabsTrigger>
                  <TabsTrigger value="reports">考勤报表</TabsTrigger>
                </TabsList>

                <TabsContent value="daily" className="space-y-6">
                  {/* Today's Statistics */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-[#333333]">总人数</CardTitle>
                        <Calendar className="h-4 w-4 text-blue-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-[#333333]">{todayStats.total}</div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-[#333333]">出勤</CardTitle>
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-[#333333]">{todayStats.present}</div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-[#333333]">迟到</CardTitle>
                        <Clock className="h-4 w-4 text-yellow-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-[#333333]">{todayStats.late}</div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-[#333333]">缺勤</CardTitle>
                        <XCircle className="h-4 w-4 text-red-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-[#333333]">{todayStats.absent}</div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-[#333333]">出勤率</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-orange-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-[#333333]">{attendanceRate}%</div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button onClick={handleTakeAttendance} className="bg-[#1890FF] hover:bg-[#1890FF]/90 text-white">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        点名考勤
                      </Button>
                      <Button variant="outline" className="border-[#E8E8E8] bg-transparent">
                        <Upload className="h-4 w-4 mr-2" />
                        批量导入
                      </Button>
                      <Button variant="outline" className="border-[#E8E8E8] bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        导出记录
                      </Button>
                    </div>
                  </div>

                  {/* Search and Filters */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#333333]">选择日期</label>
                      <Input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="border-[#E8E8E8]"
                      />
                    </div>

                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="搜索学生姓名、学号"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 border-[#E8E8E8]"
                      />
                    </div>

                    <Select value={classFilter} onValueChange={setClassFilter}>
                      <SelectTrigger className="border-[#E8E8E8]">
                        <SelectValue placeholder="选择班级" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部班级</SelectItem>
                        <SelectItem value="高三(1)班">高三(1)班</SelectItem>
                        <SelectItem value="高三(2)班">高三(2)班</SelectItem>
                        <SelectItem value="高二(1)班">高二(1)班</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="border-[#E8E8E8]">
                        <SelectValue placeholder="考勤状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部状态</SelectItem>
                        <SelectItem value="出勤">出勤</SelectItem>
                        <SelectItem value="迟到">迟到</SelectItem>
                        <SelectItem value="请假">请假</SelectItem>
                        <SelectItem value="缺勤">缺勤</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Attendance Table */}
                  <div className="border border-[#E8E8E8] rounded-lg">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-[#F0F2F5]">
                          <TableHead className="text-[#333333] font-medium">学号</TableHead>
                          <TableHead className="text-[#333333] font-medium">姓名</TableHead>
                          <TableHead className="text-[#333333] font-medium">班级</TableHead>
                          <TableHead className="text-[#333333] font-medium">考勤状态</TableHead>
                          <TableHead className="text-[#333333] font-medium">签到时间</TableHead>
                          <TableHead className="text-[#333333] font-medium">签退时间</TableHead>
                          <TableHead className="text-[#333333] font-medium">备注</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredRecords.map((record) => (
                          <TableRow key={record.id} className="hover:bg-[#F0F2F5]/50">
                            <TableCell className="text-[#333333]">{record.studentId}</TableCell>
                            <TableCell className="text-[#333333] font-medium">{record.studentName}</TableCell>
                            <TableCell className="text-[#333333]">{record.class}</TableCell>
                            <TableCell>{getStatusBadge(record.status)}</TableCell>
                            <TableCell className="text-[#333333]">{record.checkInTime || "-"}</TableCell>
                            <TableCell className="text-[#333333]">{record.checkOutTime || "-"}</TableCell>
                            <TableCell className="text-[#333333]">{record.notes || "-"}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </TabsContent>

                <TabsContent value="statistics" className="space-y-6">
                  <div className="border border-[#E8E8E8] rounded-lg">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-[#F0F2F5]">
                          <TableHead className="text-[#333333] font-medium">班级</TableHead>
                          <TableHead className="text-[#333333] font-medium">总人数</TableHead>
                          <TableHead className="text-[#333333] font-medium">出勤</TableHead>
                          <TableHead className="text-[#333333] font-medium">迟到</TableHead>
                          <TableHead className="text-[#333333] font-medium">缺勤</TableHead>
                          <TableHead className="text-[#333333] font-medium">请假</TableHead>
                          <TableHead className="text-[#333333] font-medium">出勤率</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockAttendanceStats.map((stat, index) => (
                          <TableRow key={index} className="hover:bg-[#F0F2F5]/50">
                            <TableCell className="text-[#333333] font-medium">{stat.class}</TableCell>
                            <TableCell className="text-[#333333]">{stat.totalStudents}</TableCell>
                            <TableCell className="text-[#333333]">{stat.present}</TableCell>
                            <TableCell className="text-[#333333]">{stat.late}</TableCell>
                            <TableCell className="text-[#333333]">{stat.absent}</TableCell>
                            <TableCell className="text-[#333333]">{stat.leave}</TableCell>
                            <TableCell>{getAttendanceRateBadge(stat.attendanceRate)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </TabsContent>

                <TabsContent value="reports" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader>
                        <CardTitle className="text-[#333333]">月度考勤趋势</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">第一周</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-[#1890FF] h-2 rounded-full" style={{ width: "95%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">95%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">第二周</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-[#1890FF] h-2 rounded-full" style={{ width: "92%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">92%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">第三周</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-[#1890FF] h-2 rounded-full" style={{ width: "88%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">88%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">第四周</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-[#1890FF] h-2 rounded-full" style={{ width: "94%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">94%</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader>
                        <CardTitle className="text-[#333333]">异常考勤统计</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">迟到次数</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "15%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">15次</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">缺勤次数</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-red-500 h-2 rounded-full" style={{ width: "8%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">8次</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">请假次数</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: "12%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">12次</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </main>
      </div>

      <AttendanceDialog open={isAttendanceDialogOpen} onOpenChange={setIsAttendanceDialogOpen} />
    </div>
  )
}
