"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface UserDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  user?: any
  onSave: (data: any) => void
}

export function UserDialog({ open, onOpenChange, user, onSave }: UserDialogProps) {
  const [formData, setFormData] = useState({
    username: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "教师",
    status: "启用",
    phone: "",
    department: "",
  })

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || "",
        name: user.name || "",
        email: user.email || "",
        password: "",
        confirmPassword: "",
        role: user.role || "教师",
        status: user.status || "启用",
        phone: user.phone || "",
        department: user.department || "",
      })
    } else {
      setFormData({
        username: "",
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "教师",
        status: "启用",
        phone: "",
        department: "",
      })
    }
  }, [user, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate passwords match for new users
    if (!user && formData.password !== formData.confirmPassword) {
      alert("密码不匹配")
      return
    }

    // Remove password confirmation from data
    const { confirmPassword, ...userData } = formData
    onSave(userData)
  }

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-[#333333]">{user ? "编辑用户" : "新增用户"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-[#333333]">
                用户名 *
              </Label>
              <Input
                id="username"
                value={formData.username}
                onChange={(e) => handleChange("username", e.target.value)}
                placeholder="请输入用户名"
                required
                className="border-[#E8E8E8]"
                disabled={!!user} // Disable editing username for existing users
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
              <Label htmlFor="email" className="text-[#333333]">
                邮箱 *
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="请输入邮箱"
                required
                className="border-[#E8E8E8]"
              />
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
              <Label htmlFor="role" className="text-[#333333]">
                角色 *
              </Label>
              <Select value={formData.role} onValueChange={(value) => handleChange("role", value)}>
                <SelectTrigger className="border-[#E8E8E8]">
                  <SelectValue placeholder="选择角色" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="管理员">管理员</SelectItem>
                  <SelectItem value="教师">教师</SelectItem>
                  <SelectItem value="班主任">班主任</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="department" className="text-[#333333]">
                部门
              </Label>
              <Input
                id="department"
                value={formData.department}
                onChange={(e) => handleChange("department", e.target.value)}
                placeholder="请输入部门"
                className="border-[#E8E8E8]"
              />
            </div>

            {!user && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-[#333333]">
                    密码 *
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    placeholder="请输入密码"
                    required
                    className="border-[#E8E8E8]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-[#333333]">
                    确认密码 *
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleChange("confirmPassword", e.target.value)}
                    placeholder="请再次输入密码"
                    required
                    className="border-[#E8E8E8]"
                  />
                </div>
              </>
            )}

            <div className="space-y-2">
              <Label htmlFor="status" className="text-[#333333]">
                状态
              </Label>
              <Select value={formData.status} onValueChange={(value) => handleChange("status", value)}>
                <SelectTrigger className="border-[#E8E8E8]">
                  <SelectValue placeholder="选择状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="启用">启用</SelectItem>
                  <SelectItem value="禁用">禁用</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="border-[#E8E8E8]">
              取消
            </Button>
            <Button type="submit" className="bg-[#1890FF] hover:bg-[#1890FF]/90 text-white">
              {user ? "更新" : "保存"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
