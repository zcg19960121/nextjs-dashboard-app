"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

interface GradeEntryDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  exam?: any
}

// Mock student data for grade entry
const mockStudentsForGrading = [
  { id: "1", studentId: "2024001", name: "张三", currentScore: 135 },
  { id: "2", studentId: "2024002", name: "李四", currentScore: 142 },
  { id: "3", studentId: "2024003", name: "王五", currentScore: 118 },
  { id: "4", studentId: "2024004", name: "赵六", currentScore: 0 },
  { id: "5", studentId: "2024005", name: "钱七", currentScore: 0 },
]

export function GradeEntryDialog({ open, onOpenChange, exam }: GradeEntryDialogProps) {
  const [students, setStudents] = useState(mockStudentsForGrading)

  const handleScoreChange = (studentId: string, score: number) => {
    setStudents((prev) =>
      prev.map((student) => (student.id === studentId ? { ...student, currentScore: score } : student)),
    )
  }

  const getGradeLevel = (score: number, totalScore: number) => {
    if (!score || !totalScore) return "-"
    const percentage = (score / totalScore) * 100
    if (percentage >= 90) return "A+"
    if (percentage >= 80) return "A"
    if (percentage >= 70) return "B"
    if (percentage >= 60) return "C"
    return "D"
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
        return <Badge variant="secondary">-</Badge>
    }
  }

  const handleSave = () => {
    // Here you would save the grades to your backend
    console.log("Saving grades:", students)
    onOpenChange(false)
  }

  if (!exam) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-[#333333]">
            成绩录入 - {exam.examName} ({exam.subject})
          </DialogTitle>
          <div className="text-sm text-muted-foreground">
            总分: {exam.totalScore}分 | 考试日期: {exam.examDate}
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="border border-[#E8E8E8] rounded-lg">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#F0F2F5]">
                  <TableHead className="text-[#333333] font-medium">学号</TableHead>
                  <TableHead className="text-[#333333] font-medium">姓名</TableHead>
                  <TableHead className="text-[#333333] font-medium">得分</TableHead>
                  <TableHead className="text-[#333333] font-medium">百分比</TableHead>
                  <TableHead className="text-[#333333] font-medium">等级</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => {
                  const grade = getGradeLevel(student.currentScore, exam.totalScore)
                  const percentage =
                    student.currentScore && exam.totalScore
                      ? ((student.currentScore / exam.totalScore) * 100).toFixed(1)
                      : "0.0"

                  return (
                    <TableRow key={student.id} className="hover:bg-[#F0F2F5]/50">
                      <TableCell className="text-[#333333]">{student.studentId}</TableCell>
                      <TableCell className="text-[#333333] font-medium">{student.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            min="0"
                            max={exam.totalScore}
                            value={student.currentScore || ""}
                            onChange={(e) => handleScoreChange(student.id, Number.parseInt(e.target.value) || 0)}
                            className="w-20 border-[#E8E8E8]"
                            placeholder="0"
                          />
                          <span className="text-sm text-muted-foreground">/ {exam.totalScore}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-[#333333]">{percentage}%</TableCell>
                      <TableCell>{getGradeBadge(grade)}</TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="border-[#E8E8E8]">
              取消
            </Button>
            <Button onClick={handleSave} className="bg-[#1890FF] hover:bg-[#1890FF]/90 text-white">
              保存成绩
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
