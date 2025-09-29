"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"

interface ClassDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  classData?: any
  onSave: (data: any) => void
}

const availableSubjects = [
  "语文",
  "数学",
  "英语",
  "物理",
  "化学",
  "生物",
  "历史",
  "地理",
  "政治",
  "音乐",
  "美术",
  "体育",
  "信息技术",
]

export function ClassDialog({ open, onOpenChange, classData, onSave }: ClassDialogProps) {
  const [formData, setFormData] = useState({
    className: "",
    grade: "",
    classNumber: "",
    headTeacher: "",
    maxCapacity: 50,
    classroom: "",
    subjects: [] as string[],
    status: "正常",
    createDate: "",
    description: "",
  })

  useEffect(() => {
    if (classData) {
      setFormData({
        className: classData.className || "",
        grade: classData.grade || "",
        classNumber: classData.classNumber || "",
        headTeacher: classData.headTeacher || "",
        maxCapacity: classData.maxCapacity || 50,
        classroom: classData.classroom || "",
        subjects: classData.subjects || [],
        status: classData.status || "正常",
        createDate: classData.createDate || "",
        description: classData.description || "",
      })
    } else {
      setFormData({
        className: "",
        grade: "",
        classNumber: "",
        headTeacher: "",
        maxCapacity: 50,
        classroom: "",
        subjects: [],
        status: "正常",
        createDate: "",
        description: "",
      })
    }
  }, [classData, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubjectChange = (subject: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        subjects: [...prev.subjects, subject],
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        subjects: prev.subjects.filter((s) => s !== subject),
      }))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-[#333333]">{classData ? "编辑班级信息" : "新增班级"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              <Label htmlFor="classNumber" className="text-[#333333]">
                班级编号 *
              </Label>
              <Input
                id="classNumber"
                value={formData.classNumber}
                onChange={(e) => handleChange("classNumber", e.target.value)}
                placeholder="请输入班级编号"
                required
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="className" className="text-[#333333]">
                班级名称 *
              </Label>
              <Input
                id="className"
                value={formData.className}
                onChange={(e) => handleChange("className", e.target.value)}
                placeholder="请输入班级名称"
                required
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="headTeacher" className="text-[#333333]">
                班主任 *
              </Label>
              <Input
                id="headTeacher"
                value={formData.headTeacher}
                onChange={(e) => handleChange("headTeacher", e.target.value)}
                placeholder="请输入班主任姓名"
                required
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxCapacity" className="text-[#333333]">
                最大容量
              </Label>
              <Input
                id="maxCapacity"
                type="number"
                value={formData.maxCapacity}
                onChange={(e) => handleChange("maxCapacity", Number.parseInt(e.target.value) || 50)}
                placeholder="请输入最大容量"
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="classroom" className="text-[#333333]">
                教室
              </Label>
              <Input
                id="classroom"
                value={formData.classroom}
                onChange={(e) => handleChange("classroom", e.target.value)}
                placeholder="请输入教室位置"
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="text-[#333333]">
                班级状态
              </Label>
              <Select value={formData.status} onValueChange={(value) => handleChange("status", value)}>
                <SelectTrigger className="border-[#E8E8E8]">
                  <SelectValue placeholder="选择状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="正常">正常</SelectItem>
                  <SelectItem value="筹备中">筹备中</SelectItem>
                  <SelectItem value="已停课">已停课</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="createDate" className="text-[#333333]">
                创建日期
              </Label>
              <Input
                id="createDate"
                type="date"
                value={formData.createDate}
                onChange={(e) => handleChange("createDate", e.target.value)}
                className="border-[#E8E8E8]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[#333333]">开设科目</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 p-4 border border-[#E8E8E8] rounded-lg">
              {availableSubjects.map((subject) => (
                <div key={subject} className="flex items-center space-x-2">
                  <Checkbox
                    id={subject}
                    checked={formData.subjects.includes(subject)}
                    onCheckedChange={(checked) => handleSubjectChange(subject, checked as boolean)}
                  />
                  <Label htmlFor={subject} className="text-sm text-[#333333]">
                    {subject}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-[#333333]">
              班级描述
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="请输入班级描述信息"
              className="border-[#E8E8E8] min-h-[80px]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="border-[#E8E8E8]">
              取消
            </Button>
            <Button type="submit" className="bg-[#1890FF] hover:bg-[#1890FF]/90 text-white">
              {classData ? "更新" : "保存"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
