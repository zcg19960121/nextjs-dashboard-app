"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Clock, Calendar } from "lucide-react"

interface AttendanceDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Mock student data for attendance taking
const mockStudentsForAttendance = [
  { id: "1", studentId: "2024001", name: "张三", class: "高三(1)班", status: "出勤" },
  { id: "2", studentId: "2024002", name: "李四", class: "高三(1)班", status: "出勤" },
  { id: "3", studentId: "2024003", name: "王五", class: "高三(1)班", status: "出勤" },
  { id: "4", studentId: "2024004", name: "赵六", class: "高三(1)班", status: "出勤" },
  { id: "5", studentId: "2024005", name: "钱七", class: "高三(1)班", status: "出勤" },
]

export function AttendanceDialog({ open, onOpenChange }: AttendanceDialogProps) {
  const [students, setStudents] = useState(mockStudentsForAttendance)
  const [selectedClass, setSelectedClass] = useState("高三(1)班")

  const handleStatusChange = (studentId: string, status: string) => {
    setStudents((prev) => prev.map((student) => (student.id === studentId ? { ...student, status } : student)))
  }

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

  const handleSave = () => {
    // Here you would save the attendance to your backend
    console.log("Saving attendance:", students)
    onOpenChange(false)
  }

  const handleQuickMark = (status: string) => {
    setStudents((prev) => prev.map((student) => ({ ...student, status })))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-[#333333]">点名考勤 - {new Date().toLocaleDateString()}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Class Selection and Quick Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#333333]">选择班级</label>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="w-40 border-[#E8E8E8]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="高三(1)班">高三(1)班</SelectItem>
                    <SelectItem value="高三(2)班">高三(2)班</SelectItem>
                    <SelectItem value="高二(1)班">高二(1)班</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickMark("出勤")}
                className="border-[#E8E8E8] bg-transparent"
              >
                全部出勤
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickMark("缺勤")}
                className="border-[#E8E8E8] bg-transparent"
              >
                全部缺勤
              </Button>
            </div>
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
                  <TableHead className="text-[#333333] font-medium">备注</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id} className="hover:bg-[#F0F2F5]/50">
                    <TableCell className="text-[#333333]">{student.studentId}</TableCell>
                    <TableCell className="text-[#333333] font-medium">{student.name}</TableCell>
                    <TableCell className="text-[#333333]">{student.class}</TableCell>
                    <TableCell>
                      <Select value={student.status} onValueChange={(value) => handleStatusChange(student.id, value)}>
                        <SelectTrigger className="w-32 border-[#E8E8E8]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="出勤">出勤</SelectItem>
                          <SelectItem value="迟到">迟到</SelectItem>
                          <SelectItem value="请假">请假</SelectItem>
                          <SelectItem value="缺勤">缺勤</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Input placeholder="备注" className="w-32 border-[#E8E8E8]" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-4 gap-4 p-4 bg-[#F0F2F5] rounded-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {students.filter((s) => s.status === "出勤").length}
              </div>
              <div className="text-sm text-[#333333]">出勤</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {students.filter((s) => s.status === "迟到").length}
              </div>
              <div className="text-sm text-[#333333]">迟到</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {students.filter((s) => s.status === "请假").length}
              </div>
              <div className="text-sm text-[#333333]">请假</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {students.filter((s) => s.status === "缺勤").length}
              </div>
              <div className="text-sm text-[#333333]">缺勤</div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="border-[#E8E8E8]">
              取消
            </Button>
            <Button onClick={handleSave} className="bg-[#1890FF] hover:bg-[#1890FF]/90 text-white">
              保存考勤
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
