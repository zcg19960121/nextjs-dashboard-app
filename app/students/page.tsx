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
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Download, Upload, Edit, Trash2, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { StudentDialog } from "@/components/students/student-dialog"
import { DeleteConfirmDialog } from "@/components/students/delete-confirm-dialog"

// Mock data for students
const mockStudents = [
  {
    id: "1",
    studentId: "2024001",
    name: "张三",
    gender: "男",
    grade: "高三",
    class: "1班",
    phone: "13800138001",
    email: "zhangsan@example.com",
    status: "在读",
    enrollDate: "2022-09-01",
  },
  {
    id: "2",
    studentId: "2024002",
    name: "李四",
    gender: "女",
    grade: "高三",
    class: "2班",
    phone: "13800138002",
    email: "lisi@example.com",
    status: "在读",
    enrollDate: "2022-09-01",
  },
  {
    id: "3",
    studentId: "2024003",
    name: "王五",
    gender: "男",
    grade: "高二",
    class: "1班",
    phone: "13800138003",
    email: "wangwu@example.com",
    status: "在读",
    enrollDate: "2023-09-01",
  },
  {
    id: "4",
    studentId: "2024004",
    name: "赵六",
    gender: "女",
    grade: "高一",
    class: "3班",
    phone: "13800138004",
    email: "zhaoliu@example.com",
    status: "休学",
    enrollDate: "2024-09-01",
  },
]

export default function StudentsPage() {
  const [students, setStudents] = useState(mockStudents)
  const [selectedStudents, setSelectedStudents] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [gradeFilter, setGradeFilter] = useState("all")
  const [classFilter, setClassFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isStudentDialogOpen, setIsStudentDialogOpen] = useState(false)
  const [editingStudent, setEditingStudent] = useState<any>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [deletingStudent, setDeletingStudent] = useState<any>(null)

  const breadcrumbItems = [{ label: "首页", href: "/" }, { label: "学生信息管理" }]

  // Filter students based on search and filters
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.includes(searchTerm) || student.studentId.includes(searchTerm) || student.phone.includes(searchTerm)
    const matchesGrade = gradeFilter === "all" || student.grade === gradeFilter
    const matchesClass = classFilter === "all" || student.class === classFilter
    const matchesStatus = statusFilter === "all" || student.status === statusFilter

    return matchesSearch && matchesGrade && matchesClass && matchesStatus
  })

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedStudents(filteredStudents.map((s) => s.id))
    } else {
      setSelectedStudents([])
    }
  }

  const handleSelectStudent = (studentId: string, checked: boolean) => {
    if (checked) {
      setSelectedStudents([...selectedStudents, studentId])
    } else {
      setSelectedStudents(selectedStudents.filter((id) => id !== studentId))
    }
  }

  const handleAddStudent = () => {
    setEditingStudent(null)
    setIsStudentDialogOpen(true)
  }

  const handleEditStudent = (student: any) => {
    setEditingStudent(student)
    setIsStudentDialogOpen(true)
  }

  const handleDeleteStudent = (student: any) => {
    setDeletingStudent(student)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (deletingStudent) {
      setStudents(students.filter((s) => s.id !== deletingStudent.id))
      setIsDeleteDialogOpen(false)
      setDeletingStudent(null)
    }
  }

  const handleSaveStudent = (studentData: any) => {
    if (editingStudent) {
      // Update existing student
      setStudents(students.map((s) => (s.id === editingStudent.id ? { ...s, ...studentData } : s)))
    } else {
      // Add new student
      const newStudent = {
        id: Date.now().toString(),
        ...studentData,
      }
      setStudents([...students, newStudent])
    }
    setIsStudentDialogOpen(false)
    setEditingStudent(null)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "在读":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">在读</Badge>
      case "休学":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">休学</Badge>
      case "退学":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">退学</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="flex-1 p-6">
          <Breadcrumb items={breadcrumbItems} />

          <Card className="bg-white border-[#E8E8E8]">
            <CardHeader>
              <CardTitle className="text-[#333333]">学生信息管理</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Action Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button onClick={handleAddStudent} className="bg-[#1890FF] hover:bg-[#1890FF]/90 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    新增学生
                  </Button>
                  <Button variant="outline" className="border-[#E8E8E8] bg-transparent">
                    <Upload className="h-4 w-4 mr-2" />
                    批量导入
                  </Button>
                  <Button variant="outline" className="border-[#E8E8E8] bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    导出数据
                  </Button>
                </div>

                {selectedStudents.length > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">已选择 {selectedStudents.length} 项</span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-[#FF4D4F] border-[#FF4D4F] hover:bg-[#FF4D4F] hover:text-white bg-transparent"
                    >
                      批量删除
                    </Button>
                  </div>
                )}
              </div>

              {/* Search and Filters */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="搜索学生姓名、学号、手机号"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 border-[#E8E8E8]"
                  />
                </div>

                <Select value={gradeFilter} onValueChange={setGradeFilter}>
                  <SelectTrigger className="border-[#E8E8E8]">
                    <SelectValue placeholder="选择年级" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部年级</SelectItem>
                    <SelectItem value="高一">高一</SelectItem>
                    <SelectItem value="高二">高二</SelectItem>
                    <SelectItem value="高三">高三</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={classFilter} onValueChange={setClassFilter}>
                  <SelectTrigger className="border-[#E8E8E8]">
                    <SelectValue placeholder="选择班级" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部班级</SelectItem>
                    <SelectItem value="1班">1班</SelectItem>
                    <SelectItem value="2班">2班</SelectItem>
                    <SelectItem value="3班">3班</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="border-[#E8E8E8]">
                    <SelectValue placeholder="学籍状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部状态</SelectItem>
                    <SelectItem value="在读">在读</SelectItem>
                    <SelectItem value="休学">休学</SelectItem>
                    <SelectItem value="退学">退学</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Data Table */}
              <div className="border border-[#E8E8E8] rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[#F0F2F5]">
                      <TableHead className="w-12">
                        <Checkbox
                          checked={selectedStudents.length === filteredStudents.length && filteredStudents.length > 0}
                          onCheckedChange={handleSelectAll}
                        />
                      </TableHead>
                      <TableHead className="text-[#333333] font-medium">学号</TableHead>
                      <TableHead className="text-[#333333] font-medium">姓名</TableHead>
                      <TableHead className="text-[#333333] font-medium">性别</TableHead>
                      <TableHead className="text-[#333333] font-medium">年级班级</TableHead>
                      <TableHead className="text-[#333333] font-medium">联系电话</TableHead>
                      <TableHead className="text-[#333333] font-medium">邮箱</TableHead>
                      <TableHead className="text-[#333333] font-medium">学籍状态</TableHead>
                      <TableHead className="text-[#333333] font-medium">入学日期</TableHead>
                      <TableHead className="text-[#333333] font-medium w-20">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map((student) => (
                      <TableRow key={student.id} className="hover:bg-[#F0F2F5]/50">
                        <TableCell>
                          <Checkbox
                            checked={selectedStudents.includes(student.id)}
                            onCheckedChange={(checked) => handleSelectStudent(student.id, checked as boolean)}
                          />
                        </TableCell>
                        <TableCell className="text-[#333333]">{student.studentId}</TableCell>
                        <TableCell className="text-[#333333] font-medium">{student.name}</TableCell>
                        <TableCell className="text-[#333333]">{student.gender}</TableCell>
                        <TableCell className="text-[#333333]">
                          {student.grade} {student.class}
                        </TableCell>
                        <TableCell className="text-[#333333]">{student.phone}</TableCell>
                        <TableCell className="text-[#333333]">{student.email}</TableCell>
                        <TableCell>{getStatusBadge(student.status)}</TableCell>
                        <TableCell className="text-[#333333]">{student.enrollDate}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleEditStudent(student)}>
                                <Edit className="h-4 w-4 mr-2" />
                                编辑
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDeleteStudent(student)}
                                className="text-[#FF4D4F] focus:text-[#FF4D4F]"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                删除
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">共 {filteredStudents.length} 条记录</div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled className="border-[#E8E8E8] bg-transparent">
                    上一页
                  </Button>
                  <Button variant="outline" size="sm" className="bg-[#1890FF] text-white border-[#1890FF]">
                    1
                  </Button>
                  <Button variant="outline" size="sm" disabled className="border-[#E8E8E8] bg-transparent">
                    下一页
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>

      <StudentDialog
        open={isStudentDialogOpen}
        onOpenChange={setIsStudentDialogOpen}
        student={editingStudent}
        onSave={handleSaveStudent}
      />

      <DeleteConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={confirmDelete}
        title="删除学生"
        description={`确定要删除学生 "${deletingStudent?.name}" 吗？此操作不可撤销。`}
      />
    </div>
  )
}
