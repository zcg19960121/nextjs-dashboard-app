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
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Search, Edit, Trash2, MoreHorizontal, Settings, Shield, Database } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { UserDialog } from "@/components/settings/user-dialog"
import { DeleteConfirmDialog } from "@/components/students/delete-confirm-dialog"

// Mock data for users
const mockUsers = [
  {
    id: "1",
    username: "admin",
    name: "系统管理员",
    email: "admin@school.com",
    role: "管理员",
    status: "启用",
    lastLogin: "2024-11-28 09:30",
    createDate: "2024-01-01",
  },
  {
    id: "2",
    username: "teacher1",
    name: "王老师",
    email: "wang@school.com",
    role: "教师",
    status: "启用",
    lastLogin: "2024-11-28 08:45",
    createDate: "2024-02-15",
  },
  {
    id: "3",
    username: "teacher2",
    name: "李老师",
    email: "li@school.com",
    role: "教师",
    status: "禁用",
    lastLogin: "2024-11-25 16:20",
    createDate: "2024-03-10",
  },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("users")
  const [users, setUsers] = useState(mockUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<any>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [deletingUser, setDeletingUser] = useState<any>(null)

  // System settings state
  const [systemSettings, setSystemSettings] = useState({
    schoolName: "示例中学",
    schoolAddress: "北京市朝阳区示例街道123号",
    schoolPhone: "010-12345678",
    schoolEmail: "info@school.com",
    academicYear: "2024-2025",
    semester: "第一学期",
    enableNotifications: true,
    enableAutoBackup: true,
    backupFrequency: "daily",
    maxLoginAttempts: 5,
    sessionTimeout: 30,
    enableAuditLog: true,
  })

  const breadcrumbItems = [{ label: "首页", href: "/" }, { label: "系统设置" }]

  // Filter users
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.includes(searchTerm) || user.username.includes(searchTerm) || user.email.includes(searchTerm)
    const matchesRole = roleFilter === "all" || user.role === roleFilter
    const matchesStatus = statusFilter === "all" || user.status === statusFilter

    return matchesSearch && matchesRole && matchesStatus
  })

  const handleAddUser = () => {
    setEditingUser(null)
    setIsUserDialogOpen(true)
  }

  const handleEditUser = (user: any) => {
    setEditingUser(user)
    setIsUserDialogOpen(true)
  }

  const handleDeleteUser = (user: any) => {
    setDeletingUser(user)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (deletingUser) {
      setUsers(users.filter((u) => u.id !== deletingUser.id))
      setIsDeleteDialogOpen(false)
      setDeletingUser(null)
    }
  }

  const handleSaveUser = (userData: any) => {
    if (editingUser) {
      setUsers(users.map((u) => (u.id === editingUser.id ? { ...u, ...userData } : u)))
    } else {
      const newUser = {
        id: Date.now().toString(),
        ...userData,
        createDate: new Date().toISOString().split("T")[0],
        lastLogin: "-",
      }
      setUsers([...users, newUser])
    }
    setIsUserDialogOpen(false)
    setEditingUser(null)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "启用":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">启用</Badge>
      case "禁用":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">禁用</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "管理员":
        return <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">管理员</Badge>
      case "教师":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">教师</Badge>
      case "班主任":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">班主任</Badge>
      default:
        return <Badge variant="secondary">{role}</Badge>
    }
  }

  const handleSystemSettingChange = (key: string, value: any) => {
    setSystemSettings((prev) => ({ ...prev, [key]: value }))
  }

  const handleSaveSystemSettings = () => {
    // Here you would save the system settings to your backend
    console.log("Saving system settings:", systemSettings)
    // Show success message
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
              <CardTitle className="text-[#333333]">系统设置</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="users">用户管理</TabsTrigger>
                  <TabsTrigger value="system">系统配置</TabsTrigger>
                  <TabsTrigger value="security">安全设置</TabsTrigger>
                  <TabsTrigger value="backup">备份管理</TabsTrigger>
                </TabsList>

                <TabsContent value="users" className="space-y-6">
                  {/* Action Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button onClick={handleAddUser} className="bg-[#1890FF] hover:bg-[#1890FF]/90 text-white">
                        <Plus className="h-4 w-4 mr-2" />
                        新增用户
                      </Button>
                    </div>
                  </div>

                  {/* Search and Filters */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="搜索用户名、姓名、邮箱"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 border-[#E8E8E8]"
                      />
                    </div>

                    <Select value={roleFilter} onValueChange={setRoleFilter}>
                      <SelectTrigger className="border-[#E8E8E8]">
                        <SelectValue placeholder="选择角色" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部角色</SelectItem>
                        <SelectItem value="管理员">管理员</SelectItem>
                        <SelectItem value="教师">教师</SelectItem>
                        <SelectItem value="班主任">班主任</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="border-[#E8E8E8]">
                        <SelectValue placeholder="用户状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部状态</SelectItem>
                        <SelectItem value="启用">启用</SelectItem>
                        <SelectItem value="禁用">禁用</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Users Table */}
                  <div className="border border-[#E8E8E8] rounded-lg">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-[#F0F2F5]">
                          <TableHead className="text-[#333333] font-medium">用户名</TableHead>
                          <TableHead className="text-[#333333] font-medium">姓名</TableHead>
                          <TableHead className="text-[#333333] font-medium">邮箱</TableHead>
                          <TableHead className="text-[#333333] font-medium">角色</TableHead>
                          <TableHead className="text-[#333333] font-medium">状态</TableHead>
                          <TableHead className="text-[#333333] font-medium">最后登录</TableHead>
                          <TableHead className="text-[#333333] font-medium">创建日期</TableHead>
                          <TableHead className="text-[#333333] font-medium w-20">操作</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredUsers.map((user) => (
                          <TableRow key={user.id} className="hover:bg-[#F0F2F5]/50">
                            <TableCell className="text-[#333333] font-medium">{user.username}</TableCell>
                            <TableCell className="text-[#333333]">{user.name}</TableCell>
                            <TableCell className="text-[#333333]">{user.email}</TableCell>
                            <TableCell>{getRoleBadge(user.role)}</TableCell>
                            <TableCell>{getStatusBadge(user.status)}</TableCell>
                            <TableCell className="text-[#333333]">{user.lastLogin}</TableCell>
                            <TableCell className="text-[#333333]">{user.createDate}</TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => handleEditUser(user)}>
                                    <Edit className="h-4 w-4 mr-2" />
                                    编辑
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Shield className="h-4 w-4 mr-2" />
                                    重置密码
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => handleDeleteUser(user)}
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

                <TabsContent value="system" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader>
                        <CardTitle className="text-[#333333] flex items-center gap-2">
                          <Settings className="h-5 w-5" />
                          基本信息
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="schoolName" className="text-[#333333]">
                            学校名称
                          </Label>
                          <Input
                            id="schoolName"
                            value={systemSettings.schoolName}
                            onChange={(e) => handleSystemSettingChange("schoolName", e.target.value)}
                            className="border-[#E8E8E8]"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="schoolAddress" className="text-[#333333]">
                            学校地址
                          </Label>
                          <Textarea
                            id="schoolAddress"
                            value={systemSettings.schoolAddress}
                            onChange={(e) => handleSystemSettingChange("schoolAddress", e.target.value)}
                            className="border-[#E8E8E8]"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="schoolPhone" className="text-[#333333]">
                            联系电话
                          </Label>
                          <Input
                            id="schoolPhone"
                            value={systemSettings.schoolPhone}
                            onChange={(e) => handleSystemSettingChange("schoolPhone", e.target.value)}
                            className="border-[#E8E8E8]"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="schoolEmail" className="text-[#333333]">
                            联系邮箱
                          </Label>
                          <Input
                            id="schoolEmail"
                            type="email"
                            value={systemSettings.schoolEmail}
                            onChange={(e) => handleSystemSettingChange("schoolEmail", e.target.value)}
                            className="border-[#E8E8E8]"
                          />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader>
                        <CardTitle className="text-[#333333] flex items-center gap-2">
                          <Database className="h-5 w-5" />
                          学期设置
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="academicYear" className="text-[#333333]">
                            学年
                          </Label>
                          <Input
                            id="academicYear"
                            value={systemSettings.academicYear}
                            onChange={(e) => handleSystemSettingChange("academicYear", e.target.value)}
                            className="border-[#E8E8E8]"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="semester" className="text-[#333333]">
                            学期
                          </Label>
                          <Select
                            value={systemSettings.semester}
                            onValueChange={(value) => handleSystemSettingChange("semester", value)}
                          >
                            <SelectTrigger className="border-[#E8E8E8]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="第一学期">第一学期</SelectItem>
                              <SelectItem value="第二学期">第二学期</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="enableNotifications" className="text-[#333333]">
                              启用系统通知
                            </Label>
                            <Switch
                              id="enableNotifications"
                              checked={systemSettings.enableNotifications}
                              onCheckedChange={(checked) => handleSystemSettingChange("enableNotifications", checked)}
                            />
                          </div>

                          <div className="flex items-center justify-between">
                            <Label htmlFor="enableAutoBackup" className="text-[#333333]">
                              启用自动备份
                            </Label>
                            <Switch
                              id="enableAutoBackup"
                              checked={systemSettings.enableAutoBackup}
                              onCheckedChange={(checked) => handleSystemSettingChange("enableAutoBackup", checked)}
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex justify-end">
                    <Button
                      onClick={handleSaveSystemSettings}
                      className="bg-[#1890FF] hover:bg-[#1890FF]/90 text-white"
                    >
                      保存设置
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="security" className="space-y-6">
                  <Card className="bg-white border-[#E8E8E8]">
                    <CardHeader>
                      <CardTitle className="text-[#333333] flex items-center gap-2">
                        <Shield className="h-5 w-5" />
                        安全配置
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="maxLoginAttempts" className="text-[#333333]">
                            最大登录尝试次数
                          </Label>
                          <Input
                            id="maxLoginAttempts"
                            type="number"
                            value={systemSettings.maxLoginAttempts}
                            onChange={(e) =>
                              handleSystemSettingChange("maxLoginAttempts", Number.parseInt(e.target.value) || 5)
                            }
                            className="border-[#E8E8E8]"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="sessionTimeout" className="text-[#333333]">
                            会话超时时间(分钟)
                          </Label>
                          <Input
                            id="sessionTimeout"
                            type="number"
                            value={systemSettings.sessionTimeout}
                            onChange={(e) =>
                              handleSystemSettingChange("sessionTimeout", Number.parseInt(e.target.value) || 30)
                            }
                            className="border-[#E8E8E8]"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="enableAuditLog" className="text-[#333333]">
                            启用审计日志
                          </Label>
                          <p className="text-sm text-muted-foreground">记录用户操作日志，用于安全审计</p>
                        </div>
                        <Switch
                          id="enableAuditLog"
                          checked={systemSettings.enableAuditLog}
                          onCheckedChange={(checked) => handleSystemSettingChange("enableAuditLog", checked)}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="backup" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader>
                        <CardTitle className="text-[#333333] flex items-center gap-2">
                          <Database className="h-5 w-5" />
                          备份设置
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="backupFrequency" className="text-[#333333]">
                            备份频率
                          </Label>
                          <Select
                            value={systemSettings.backupFrequency}
                            onValueChange={(value) => handleSystemSettingChange("backupFrequency", value)}
                          >
                            <SelectTrigger className="border-[#E8E8E8]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="daily">每日</SelectItem>
                              <SelectItem value="weekly">每周</SelectItem>
                              <SelectItem value="monthly">每月</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Button className="w-full bg-[#1890FF] hover:bg-[#1890FF]/90 text-white">立即备份</Button>
                          <Button variant="outline" className="w-full border-[#E8E8E8] bg-transparent">
                            恢复备份
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white border-[#E8E8E8]">
                      <CardHeader>
                        <CardTitle className="text-[#333333]">备份历史</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 border border-[#E8E8E8] rounded-lg">
                            <div>
                              <div className="font-medium text-[#333333]">2024-11-28 02:00</div>
                              <div className="text-sm text-muted-foreground">自动备份 - 125MB</div>
                            </div>
                            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">成功</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 border border-[#E8E8E8] rounded-lg">
                            <div>
                              <div className="font-medium text-[#333333]">2024-11-27 02:00</div>
                              <div className="text-sm text-muted-foreground">自动备份 - 124MB</div>
                            </div>
                            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">成功</Badge>
                          </div>
                          <div className="flex items-center justify-between p-3 border border-[#E8E8E8] rounded-lg">
                            <div>
                              <div className="font-medium text-[#333333]">2024-11-26 02:00</div>
                              <div className="text-sm text-muted-foreground">自动备份 - 123MB</div>
                            </div>
                            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">成功</Badge>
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

      <UserDialog
        open={isUserDialogOpen}
        onOpenChange={setIsUserDialogOpen}
        user={editingUser}
        onSave={handleSaveUser}
      />

      <DeleteConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={confirmDelete}
        title="删除用户"
        description={`确定要删除用户 "${deletingUser?.name}" 吗？此操作不可撤销。`}
      />
    </div>
  )
}
