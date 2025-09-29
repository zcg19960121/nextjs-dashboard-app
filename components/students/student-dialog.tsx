"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface StudentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  student?: any
  onSave: (data: any) => void
}

export function StudentDialog({ open, onOpenChange, student, onSave }: StudentDialogProps) {
  const [formData, setFormData] = useState({
    studentId: "",
    name: "",
    gender: "",
    grade: "",
    class: "",
    phone: "",
    email: "",
    status: "在读",
    enrollDate: "",
    address: "",
    parentName: "",
    parentPhone: "",
    notes: "",
  })

  useEffect(() => {
    if (student) {
      setFormData({
        studentId: student.studentId || "",
        name: student.name || "",
        gender: student.gender || "",
        grade: student.grade || "",
        class: student.class || "",
        phone: student.phone || "",
        email: student.email || "",
        status: student.status || "在读",
        enrollDate: student.enrollDate || "",
        address: student.address || "",
        parentName: student.parentName || "",
        parentPhone: student.parentPhone || "",
        notes: student.notes || "",
      })
    } else {
      setFormData({
        studentId: "",
        name: "",
        gender: "",
        grade: "",
        class: "",
        phone: "",
        email: "",
        status: "在读",
        enrollDate: "",
        address: "",
        parentName: "",
        parentPhone: "",
        notes: "",
      })
    }
  }, [student, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-[#333333]">{student ? "编辑学生信息" : "新增学生"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="studentId" className="text-[#333333]">
                学号 *
              </Label>
              <Input
                id="studentId"
                value={formData.studentId}
                onChange={(e) => handleChange("studentId", e.target.value)}
                placeholder="请输入学号"
                required
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="name" className="text-[#333333]">
                姓名 *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="请输入姓名"
                required
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender" className="text-[#333333]">
                性别 *
              </Label>
              <Select value={formData.gender} onValueChange={(value) => handleChange("gender", value)}>
                <SelectTrigger className="border-[#E8E8E8]">
                  <SelectValue placeholder="选择性别" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="男">男</SelectItem>
                  <SelectItem value="女">女</SelectItem>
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
              <Label htmlFor="phone" className="text-[#333333]">
                联系电话
              </Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="请输入联系电话"
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#333333]">
                邮箱
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="请输入邮箱"
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="text-[#333333]">
                学籍状态
              </Label>
              <Select value={formData.status} onValueChange={(value) => handleChange("status", value)}>
                <SelectTrigger className="border-[#E8E8E8]">
                  <SelectValue placeholder="选择状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="在读">在读</SelectItem>
                  <SelectItem value="休学">休学</SelectItem>
                  <SelectItem value="退学">退学</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="enrollDate" className="text-[#333333]">
                入学日期
              </Label>
              <Input
                id="enrollDate"
                type="date"
                value={formData.enrollDate}
                onChange={(e) => handleChange("enrollDate", e.target.value)}
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="parentName" className="text-[#333333]">
                家长姓名
              </Label>
              <Input
                id="parentName"
                value={formData.parentName}
                onChange={(e) => handleChange("parentName", e.target.value)}
                placeholder="请输入家长姓名"
                className="border-[#E8E8E8]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="parentPhone" className="text-[#333333]">
                家长电话
              </Label>
              <Input
                id="parentPhone"
                value={formData.parentPhone}
                onChange={(e) => handleChange("parentPhone", e.target.value)}
                placeholder="请输入家长电话"
                className="border-[#E8E8E8]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address" className="text-[#333333]">
              家庭地址
            </Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => handleChange("address", e.target.value)}
              placeholder="请输入家庭地址"
              className="border-[#E8E8E8]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-[#333333]">
              备注
            </Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              placeholder="请输入备注信息"
              className="border-[#E8E8E8] min-h-[80px]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="border-[#E8E8E8]">
              取消
            </Button>
            <Button type="submit" className="bg-[#1890FF] hover:bg-[#1890FF]/90 text-white">
              {student ? "更新" : "保存"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
