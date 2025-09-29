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
import { Plus, Search, Download, Upload, Edit, Trash2, MoreHorizontal, Users, Eye } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ClassDialog } from "@/components/classes/class-dialog"
import { DeleteConfirmDialog } from "@/components/students/delete-confirm-dialog"

// Mock data for classes
const mockClasses = [
  {
    id: "1",
    className: "高三(1)班",
    grade: "高三",
    classNumber: "1",
    headTeacher: "王老师",
    studentCount: 45,
    maxCapacity: 50,
    classroom: "教学楼A-301",
    subjects: ["语文", "数学", "英语", "物理", "化学"],
    status: "正常",
    createDate: "2022-09-01",
  },
  {
    id: "2",
    className: "高三(2)班",
    grade: "高三",
    classNumber: "2",
    headTeacher: "李老师",
    studentCount: 48,
    maxCapacity: 50,
    classroom: "教学楼A-302",
    subjects: ["语文", "数学", "英语", "物理", "化学"],
    status: "正常",
    createDate: "2022-09-01",
  },
  {
    id: "3",
    className: "高二(1)班",
    grade: "高二",
    classNumber: "1",
    headTeacher: "张老师",
    studentCount: 42,
    maxCapacity: 50,
    classroom: "教学楼B-201",
    subjects: ["语文", "数学", "英语", "物理", "化学", "生物"],
    status: "正常",
    createDate: "2023-09-01",
  },
  {
    id: "4",
    className: "高一(3)班",
    grade: "高一",
    classNumber: "3",
    headTeacher: "赵老师",
    studentCount: 38,
    maxCapacity: 50,
    classroom: "教学楼C-103",
    subjects: ["语文", "数学", "英语", "物理", "化学", "生物", "历史", "地理"],
    status: "筹备中",
    createDate: "2024-09-01",
  },
]

export default function ClassesPage() {
  const [classes, setClasses] = useState(mockClasses)
  const [selectedClasses, setSelectedClasses] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [gradeFilter, setGradeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isClassDialogOpen, setIsClassDialogOpen] = useState(false)
  const [editingClass, setEditingClass] = useState<any>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [deletingClass, setDeletingClass] = useState<any>(null)

  const breadcrumbItems = [{ label: "首页", href: "/" }, { label: "班级管理" }]

  // Filter classes based on search and filters
  const filteredClasses = classes.filter((classItem) => {
    const matchesSearch =
      classItem.className.includes(searchTerm) ||
      classItem.headTeacher.includes(searchTerm) ||
      classItem.classroom.includes(searchTerm)
    const matchesGrade = gradeFilter === "all" || classItem.grade === gradeFilter
    const matchesStatus = statusFilter === "all" || classItem.status === statusFilter

    return matchesSearch && matchesGrade && matchesStatus
  })

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedClasses(filteredClasses.map((c) => c.id))
    } else {
      setSelectedClasses([])
    }
  }

  const handleSelectClass = (classId: string, checked: boolean) => {
    if (checked) {
      setSelectedClasses([...selectedClasses, classId])
    } else {
      setSelectedClasses(selectedClasses.filter((id) => id !== classId))
    }
  }

  const handleAddClass = () => {
    setEditingClass(null)
    setIsClassDialogOpen(true)
  }

  const handleEditClass = (classItem: any) => {
    setEditingClass(classItem)
    setIsClassDialogOpen(true)
  }

  const handleDeleteClass = (classItem: any) => {
    setDeletingClass(classItem)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (deletingClass) {
      setClasses(classes.filter((c) => c.id !== deletingClass.id))
      setIsDeleteDialogOpen(false)
      setDeletingClass(null)
    }
  }

  const handleSaveClass = (classData: any) => {
    if (editingClass) {
      // Update existing class
      setClasses(classes.map((c) => (c.id === editingClass.id ? { ...c, ...classData } : c)))
    } else {
      // Add new class
      const newClass = {
        id: Date.now().toString(),
        ...classData,
      }
      setClasses([...classes, newClass])
    }
    setIsClassDialogOpen(false)
    setEditingClass(null)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "正常":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">正常</Badge>
      case "筹备中":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">筹备中</Badge>
      case "已停课":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">已停课</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getCapacityBadge = (current: number, max: number) => {
    const percentage = (current / max) * 100
    if (percentage >= 90) {
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          {current}/{max}
        </Badge>
      )
    } else if (percentage >= 80) {
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          {current}/{max}
        </Badge>
      )
    } else {
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          {current}/{max}
        </Badge>
      )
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
              <CardTitle className="text-[#333333]">班级管理</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Action Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button onClick={handleAddClass} className="bg-[#1890FF] hover:bg-[#1890FF]/90 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    新增班级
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

                {selectedClasses.length > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">已选择 {selectedClasses.length} 项</span>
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="搜索班级名称、班主任、教室"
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

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="border-[#E8E8E8]">
                    <SelectValue placeholder="班级状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部状态</SelectItem>
                    <SelectItem value="正常">正常</SelectItem>
                    <SelectItem value="筹备中">筹备中</SelectItem>
                    <SelectItem value="已停课">已停课</SelectItem>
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
                          checked={selectedClasses.length === filteredClasses.length && filteredClasses.length > 0}
                          onCheckedChange={handleSelectAll}
                        />
                      </TableHead>
                      <TableHead className="text-[#333333] font-medium">班级名称</TableHead>
                      <TableHead className="text-[#333333] font-medium">年级</TableHead>
                      <TableHead className="text-[#333333] font-medium">班主任</TableHead>
                      <TableHead className="text-[#333333] font-medium">学生人数</TableHead>
                      <TableHead className="text-[#333333] font-medium">教室</TableHead>
                      <TableHead className="text-[#333333] font-medium">开设科目</TableHead>
                      <TableHead className="text-[#333333] font-medium">状态</TableHead>
                      <TableHead className="text-[#333333] font-medium">创建日期</TableHead>
                      <TableHead className="text-[#333333] font-medium w-20">操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredClasses.map((classItem) => (
                      <TableRow key={classItem.id} className="hover:bg-[#F0F2F5]/50">
                        <TableCell>
                          <Checkbox
                            checked={selectedClasses.includes(classItem.id)}
                            onCheckedChange={(checked) => handleSelectClass(classItem.id, checked as boolean)}
                          />
                        </TableCell>
                        <TableCell className="text-[#333333] font-medium">{classItem.className}</TableCell>
                        <TableCell className="text-[#333333]">{classItem.grade}</TableCell>
                        <TableCell className="text-[#333333]">{classItem.headTeacher}</TableCell>
                        <TableCell>{getCapacityBadge(classItem.studentCount, classItem.maxCapacity)}</TableCell>
                        <TableCell className="text-[#333333]">{classItem.classroom}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {classItem.subjects.slice(0, 3).map((subject, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {subject}
                              </Badge>
                            ))}
                            {classItem.subjects.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{classItem.subjects.length - 3}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(classItem.status)}</TableCell>
                        <TableCell className="text-[#333333]">{classItem.createDate}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                查看详情
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Users className="h-4 w-4 mr-2" />
                                学生列表
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleEditClass(classItem)}>
                                <Edit className="h-4 w-4 mr-2" />
                                编辑
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDeleteClass(classItem)}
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
                <div className="text-sm text-muted-foreground">共 {filteredClasses.length} 条记录</div>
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

      <ClassDialog
        open={isClassDialogOpen}
        onOpenChange={setIsClassDialogOpen}
        classData={editingClass}
        onSave={handleSaveClass}
      />

      <DeleteConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={confirmDelete}
        title="删除班级"
        description={`确定要删除班级 "${deletingClass?.className}" 吗？此操作不可撤销。`}
      />
    </div>
  )
}
