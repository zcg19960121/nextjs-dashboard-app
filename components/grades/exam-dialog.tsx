"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface ExamDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  exam?: any
  onSave: (data: any) => void
}

export function ExamDialog({ open, onOpenChange, exam, onSave }: ExamDialogProps) {
  const [formData, setFormData] = useState({
    examName: "",
    subject: "",
    examType: "",
    grade: "",
    class: "",
    examDate: "",
    totalScore: 100,
    duration: 90,
    status: "未开始",
    description: "",
  })

  useEffect(() => {
    if (exam) {
      setFormData({
        examName: exam.examName || "",
        subject: exam.subject || "",
        examType: exam.examType || "",
        grade: exam.grade || "",
        class: exam.class || "",
        examDate: exam.examDate || "",
        totalScore: exam.totalScore || 100,
        duration: exam.duration || 90,
        status: exam.status || "未开始",
        description: exam.description || "",
      })
    } else {
      setFormData({
        examName: "",
        subject: "",
        examType: "",
        grade: "",
        class: "",
        examDate: "",
        totalScore: 100,
        duration: 90,
        status: "未开始",
        description: "",
      })
    }
  }, [exam, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-[#333333]">{exam ? "编辑考试信息" : "新增考试"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="examName" className="text-[#333333]">
                考试名称 *
              </Label>
              <Input
                id="examName"
                value={formData.examName}
                onChange={(e) => handleChange("examName", e.target.value)}
                placeholder="请输入考试名称"
                required
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject" className="text-[#333333]">
                科目 *
              </Label>
              <Select value={formData.subject} onValueChange={(value) => handleChange("subject", value)}>
                <SelectTrigger className="border-[#E8E8E8]">
                  <SelectValue placeholder="选择科目" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="语文">语文</SelectItem>
                  <SelectItem value="数学">数学</SelectItem>
                  <SelectItem value="英语">英语</SelectItem>
                  <SelectItem value="物理">物理</SelectItem>
                  <SelectItem value="化学">化学</SelectItem>
                  <SelectItem value="生物">生物</SelectItem>
                  <SelectItem value="历史">历史</SelectItem>
                  <SelectItem value="地理">地理</SelectItem>
                  <SelectItem value="政治">政治</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="examType" className="text-[#333333]">
                考试类型 *
              </Label>
              <Select value={formData.examType} onValueChange={(value) => handleChange("examType", value)}>
                <SelectTrigger className="border-[#E8E8E8]">
                  <SelectValue placeholder="选择考试类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="期中考试">期中考试</SelectItem>
                  <SelectItem value="期末考试">期末考试</SelectItem>
                  <SelectItem value="月考">月考</SelectItem>
                  <SelectItem value="单元测试">单元测试</SelectItem>
                  <SelectItem value="模拟考试">模拟考试</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="grade" className="text-[#333333]">
                年级 *
              </Label>
              <Select value={formData.grade} onValueChange={(value) => handleChange("grade", value)}>
                <SelectTrigger className="border-[#E8E8E8]">
                  <SelectValue placeholder="选择年级" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="高一">高一</SelectItem>
                  <SelectItem value="高二">高二</SelectItem>
                  <SelectItem value="高三">高三</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="class" className="text-[#333333]">
                班级 *
              </Label>
              <Select value={formData.class} onValueChange={(value) => handleChange("class", value)}>
                <SelectTrigger className="border-[#E8E8E8]">
                  <SelectValue placeholder="选择班级" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1班">1班</SelectItem>
                  <SelectItem value="2班">2班</SelectItem>
                  <SelectItem value="3班">3班</SelectItem>
                  <SelectItem value="4班">4班</SelectItem>
                  <SelectItem value="5班">5班</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="examDate" className="text-[#333333]">
                考试日期 *
              </Label>
              <Input
                id="examDate"
                type="date"
                value={formData.examDate}
                onChange={(e) => handleChange("examDate", e.target.value)}
                required
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="totalScore" className="text-[#333333]">
                总分
              </Label>
              <Input
                id="totalScore"
                type="number"
                value={formData.totalScore}
                onChange={(e) => handleChange("totalScore", Number.parseInt(e.target.value) || 100)}
                placeholder="请输入总分"
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration" className="text-[#333333]">
                考试时长(分钟)
              </Label>
              <Input
                id="duration"
                type="number"
                value={formData.duration}
                onChange={(e) => handleChange("duration", Number.parseInt(e.target.value) || 90)}
                placeholder="请输入考试时长"
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="text-[#333333]">
                考试状态
              </Label>
              <Select value={formData.status} onValueChange={(value) => handleChange("status", value)}>
                <SelectTrigger className="border-[#E8E8E8]">
                  <SelectValue placeholder="选择状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="未开始">未开始</SelectItem>
                  <SelectItem value="进行中">进行中</SelectItem>
                  <SelectItem value="已完成">已完成</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-[#333333]">
              考试说明
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="请输入考试说明"
              className="border-[#E8E8E8] min-h-[80px]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="border-[#E8E8E8]">
              取消
            </Button>
            <Button type="submit" className="bg-[#1890FF] hover:bg-[#1890FF]/90 text-white">
              {exam ? "更新" : "保存"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
