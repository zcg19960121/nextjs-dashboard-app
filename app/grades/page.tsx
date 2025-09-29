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
import { Plus, Search, Download, Upload, Edit, Trash2, MoreHorizontal, BarChart3, TrendingUp } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ExamDialog } from "@/components/grades/exam-dialog"
import { GradeEntryDialog } from "@/components/grades/grade-entry-dialog"
import { DeleteConfirmDialog } from "@/components/students/delete-confirm-dialog"

// Mock data for exams
const mockExams = [
  {
    id: "1",
    examName: "期中考试",
    subject: "数学",
    examType: "期中考试",
    grade: "高三",
    class: "1班",
    examDate: "2024-11-15",
    totalScore: 150,
    duration: 120,
    status: "已完成",
    averageScore: 125.5,
    passRate: 92.5,
  },
  {
    id: "2",
    examName: "月考测试",
    subject: "英语",
    examType: "月考",
    grade: "高三",
    class: "2班",
    examDate: "2024-11-20",
    totalScore: 150,
    duration: 120,
    status: "进行中",
    averageScore: 0,
    passRate: 0,
  },
  {
    id: "3",
    examName: "单元测试",
    subject: "物理",
    examType: "单元测试",
    grade: "高二",
    class: "1班",
    examDate: "2024-11-25",
    totalScore: 100,
    duration: 90,
    status: "未开始",
    averageScore: 0,
    passRate: 0,
  },
]

// Mock data for grades
const mockGrades = [
  {
    id: "1",
    examId: "1",
    studentId: "2024001",
    studentName: "张三",
    class: "高三(1)班",
    subject: "数学",
    score: 135,
    totalScore: 150,
    rank: 5,
    grade: "A",
    submitTime: "2024-11-15 10:30",
  },
  {
    id: "2",
    examId: "1",
    studentId: "2024002",
    studentName: "李四",
    class: "高三(1)班",
    subject: "数学",
    score: 142,
    totalScore: 150,
    rank: 2,
    grade: "A+",
    submitTime: "2024-11-15 10:25",
  },
  {
    id: "3",
    examId: "1",
    studentId: "2024003",
    studentName: "王五",
    class: "高三(1)班",
    subject: "数学",
    score: 118,
    totalScore: 150,
    rank: 15,
    grade: "B",
    submitTime: "2024-11-15 10:45",
  },
]

export default function GradesPage() {
  const [activeTab, setActiveTab] = useState("exams")
  const [exams, setExams] = useState(mockExams)
  const [grades, setGrades] = useState(mockGrades)
  const [searchTerm, setSearchTerm] = useState("")
  const [gradeFilter, setGradeFilter] = useState("all")
  const [subjectFilter, setSubjectFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isExamDialogOpen, setIsExamDialogOpen] = useState(false)
  const [isGradeDialogOpen, setIsGradeDialogOpen] = useState(false)
  const [editingExam, setEditingExam] = useState<any>(null)
  const [selectedExam, setSelectedExam] = useState<any>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [deletingItem, setDeletingItem] = useState<any>(null)

  const breadcrumbItems = [{ label: "首页", href: "/" }, { label: "成绩管理" }]

  // Filter exams based on search and filters
  const filteredExams = exams.filter((exam) => {
    const matchesSearch = exam.examName.includes(searchTerm) || exam.subject.includes(searchTerm)
    const matchesGrade = gradeFilter === "all" || exam.grade === gradeFilter
    const matchesSubject = subjectFilter === "all" || exam.subject === subjectFilter
    const matchesStatus = statusFilter === "all" || exam.status === statusFilter

    return matchesSearch && matchesGrade && matchesSubject && matchesStatus
  })

  // Filter grades based on search and filters
  const filteredGrades = grades.filter((grade) => {
    const matchesSearch = grade.studentName.includes(searchTerm) || grade.studentId.includes(searchTerm)
    const matchesSubject = subjectFilter === "all" || grade.subject === subjectFilter

    return matchesSearch && matchesSubject
  })

  const handleAddExam = () => {
    setEditingExam(null)
    setIsExamDialogOpen(true)
  }

  const handleEditExam = (exam: any) => {
    setEditingExam(exam)
    setIsExamDialogOpen(true)
  }

  const handleDeleteExam = (exam: any) => {
    setDeletingItem(exam)
    setIsDeleteDialogOpen(true)
  }

  const handleGradeEntry = (exam: any) => {
    setSelectedExam(exam)
    setIsGradeDialogOpen(true)
  }

  const confirmDelete = () => {
    if (deletingItem) {
      if (activeTab === "exams") {
        setExams(exams.filter((e) => e.id !== deletingItem.id))
      }
      setIsDeleteDialogOpen(false)
      setDeletingItem(null)
    }
  }

  const handleSaveExam = (examData: any) => {
    if (editingExam) {
      setExams(exams.map((e) => (e.id === editingExam.id ? { ...e, ...examData } : e)))
    } else {
      const newExam = {
        id: Date.now().toString(),
        ...examData,
        averageScore: 0,
        passRate: 0,
      }
      setExams([...exams, newExam])
    }
    setIsExamDialogOpen(false)
    setEditingExam(null)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "已完成":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">已完成</Badge>
      case "进行中":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">进行中</Badge>
      case "未开始":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">未开始</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getGradeBadge = (grade: string) => {
    switch (grade) {
      case "A+":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">A+</Badge>
      case "A":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">A</Badge>
      case "B":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">B</Badge>
      case "C":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">C</Badge>
      case "D":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">D</Badge>
      default:
        return <Badge variant="secondary">{grade}</Badge>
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
              <CardTitle className="text-[#333333]">成绩管理</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="exams">考试管理</TabsTrigger>
                  <TabsTrigger value="grades">成绩录入</TabsTrigger>
                  <TabsTrigger value="statistics">统计分析</TabsTrigger>
                </TabsList>

                <TabsContent value="exams" className="space-y-6">
                  {/* Action Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button onClick={handleAddExam} className="bg-[#1890FF] hover:bg-[#1890FF]/90 text-white">
                        <Plus className="h-4 w-4 mr-2" />
                        新增考试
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
                  </div>

                  {/* Search and Filters */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="搜索考试名称、科目"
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

                    <Select value={subjectFilter} onValueChange={setSubjectFilter}>
                      <SelectTrigger className="border-[#E8E8E8]">
                        <SelectValue placeholder="选择科目" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部科目</SelectItem>
                        <SelectItem value="语文">语文</SelectItem>
                        <SelectItem value="数学">数学</SelectItem>
                        <SelectItem value="英语">英语</SelectItem>
                        <SelectItem value="物理">物理</SelectItem>
                        <SelectItem value="化学">化学</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="border-[#E8E8E8]">
                        <SelectValue placeholder="考试状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部状态</SelectItem>
                        <SelectItem value="未开始">未开始</SelectItem>
                        <SelectItem value="进行中">进行中</SelectItem>
                        <SelectItem value="已完成">已完成</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Exams Table */}
                  <div className="border border-[#E8E8E8] rounded-lg">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-[#F0F2F5]">
                          <TableHead className="text-[#333333] font-medium">考试名称</TableHead>
                          <TableHead className="text-[#333333] font-medium">科目</TableHead>
                          <TableHead className="text-[#333333] font-medium">考试类型</TableHead>
                          <TableHead className="text-[#333333] font-medium">年级班级</TableHead>
                          <TableHead className="text-[#333333] font-medium">考试日期</TableHead>
                          <TableHead className="text-[#333333] font-medium">总分</TableHead>
                          <TableHead className="text-[#333333] font-medium">平均分</TableHead>
                          <TableHead className="text-[#333333] font-medium">及格率</TableHead>
                          <TableHead className="text-[#333333] font-medium">状态</TableHead>
                          <TableHead className="text-[#333333] font-medium w-20">操作</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredExams.map((exam) => (
                          <TableRow key={exam.id} className="hover:bg-[#F0F2F5]/50">
                            <TableCell className="text-[#333333] font-medium">{exam.examName}</TableCell>
                            <TableCell className="text-[#333333]">{exam.subject}</TableCell>
                            <TableCell className="text-[#333333]">{exam.examType}</TableCell>
                            <TableCell className="text-[#333333]">
                              {exam.grade} {exam.class}
                            </TableCell>
                            <TableCell className="text-[#333333]">{exam.examDate}</TableCell>
                            <TableCell className="text-[#333333]">{exam.totalScore}</TableCell>
                            <TableCell className="text-[#333333]">
                              {exam.averageScore > 0 ? exam.averageScore.toFixed(1) : "-"}
                            </TableCell>
                            <TableCell className="text-[#333333]">
                              {exam.passRate > 0 ? `${exam.passRate}%` : "-"}
                            </TableCell>
                            <TableCell>{getStatusBadge(exam.status)}</TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => handleGradeEntry(exam)}>
                                    <Edit className="h-4 w-4 mr-2" />
                                    录入成绩
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <BarChart3 className="h-4 w-4 mr-2" />
                                    查看统计
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleEditExam(exam)}>
                                    <Edit className="h-4 w-4 mr-2" />
                                    编辑
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => handleDeleteExam(exam)}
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
                </TabsContent>

                <TabsContent value="grades" className="space-y-6">
                  {/* Search and Filters */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="搜索学生姓名、学号"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 border-[#E8E8E8]"
                      />
                    </div>

                    <Select value={subjectFilter} onValueChange={setSubjectFilter}>
                      <SelectTrigger className="border-[#E8E8E8]">
                        <SelectValue placeholder="选择科目" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部科目</SelectItem>
                        <SelectItem value="语文">语文</SelectItem>
                        <SelectItem value="数学">数学</SelectItem>
                        <SelectItem value="英语">英语</SelectItem>
                        <SelectItem value="物理">物理</SelectItem>
                        <SelectItem value="化学">化学</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Grades Table */}
                  <div className="border border-[#E8E8E8] rounded-lg">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-[#F0F2F5]">
                          <TableHead className="text-[#333333] font-medium">学号</TableHead>
                          <TableHead className="text-[#333333] font-medium">姓名</TableHead>
                          <TableHead className="text-[#333333] font-medium">班级</TableHead>
                          <TableHead className="text-[#333333] font-medium">科目</TableHead>
                          <TableHead className="text-[#333333] font-medium">得分</TableHead>
                          <TableHead className="text-[#333333] font-medium">总分</TableHead>
                          <TableHead className="text-[#333333] font-medium">百分比</TableHead>
                          <TableHead className="text-[#333333] font-medium">等级</TableHead>
                          <TableHead className="text-[#333333] font-medium">排名</TableHead>
                          <TableHead className="text-[#333333] font-medium">提交时间</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredGrades.map((grade) => (
                          <TableRow key={grade.id} className="hover:bg-[#F0F2F5]/50">
                            <TableCell className="text-[#333333]">{grade.studentId}</TableCell>
                            <TableCell className="text-[#333333] font-medium">{grade.studentName}</TableCell>
                            <TableCell className="text-[#333333]">{grade.class}</TableCell>
                            <TableCell className="text-[#333333]">{grade.subject}</TableCell>
                            <TableCell className="text-[#333333] font-medium">{grade.score}</TableCell>
                            <TableCell className="text-[#333333]">{grade.totalScore}</TableCell>
                            <TableCell className="text-[#333333]">
                              {((grade.score / grade.totalScore) * 100).toFixed(1)}%
                            </TableCell>
                            <TableCell>{getGradeBadge(grade.grade)}</TableCell>
                            <TableCell className="text-[#333333]">#{grade.rank}</TableCell>
                            <TableCell className="text-[#333333]">{grade.submitTime}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </TabsContent>

                <TabsContent value="statistics" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-[#333333]">总考试数</CardTitle>
                        <BarChart3 className="h-4 w-4 text-blue-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-[#333333]">{exams.length}</div>
                        <p className="text-xs text-muted-foreground">本学期已组织考试</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-[#333333]">平均分</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-[#333333]">125.5</div>
                        <p className="text-xs text-muted-foreground">全校平均成绩</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-[#333333]">及格率</CardTitle>
                        <BarChart3 className="h-4 w-4 text-orange-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-[#333333]">92.5%</div>
                        <p className="text-xs text-muted-foreground">整体及格率</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-[#333333]">优秀率</CardTitle>
                        <TrendingUp className="h-4 w-4 text-purple-600" />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-[#333333]">68.2%</div>
                        <p className="text-xs text-muted-foreground">优秀学生比例</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader>
                        <CardTitle className="text-[#333333]">各科目平均分</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">数学</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-[#1890FF] h-2 rounded-full" style={{ width: "83.7%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">125.5</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">英语</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-[#1890FF] h-2 rounded-full" style={{ width: "78.0%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">117.0</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">物理</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-[#1890FF] h-2 rounded-full" style={{ width: "72.0%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">72.0</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader>
                        <CardTitle className="text-[#333333]">成绩分布</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">优秀 (90-100分)</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full" style={{ width: "68.2%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">68.2%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">良好 (80-89分)</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: "24.3%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">24.3%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">及格 (60-79分)</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "5.8%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">5.8%</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[#333333]">不及格 (0-59分)</span>
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 rounded-full h-2">
                                <div className="bg-red-500 h-2 rounded-full" style={{ width: "1.7%" }}></div>
                              </div>
                              <span className="text-sm font-medium text-[#333333]">1.7%</span>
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

      <ExamDialog
        open={isExamDialogOpen}
        onOpenChange={setIsExamDialogOpen}
        exam={editingExam}
        onSave={handleSaveExam}
      />

      <GradeEntryDialog open={isGradeDialogOpen} onOpenChange={setIsGradeDialogOpen} exam={selectedExam} />

      <DeleteConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={confirmDelete}
        title="删除考试"
        description={`确定要删除考试 "${deletingItem?.examName}" 吗？此操作不可撤销。`}
      />
    </div>
  )
}
