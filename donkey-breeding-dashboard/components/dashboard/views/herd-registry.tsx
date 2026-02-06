"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Filter, Plus, Syringe, ArrowRightLeft, Heart } from "lucide-react"
import { AddDonkeyModal } from "../add-donkey-modal"

const donkeyRegistry = [
  {
    id: "DB-2023001",
    breed: "德州黑驴",
    age: 4,
    status: "健康",
    statusColor: "success" as const,
    birthDate: "2019-03-15",
    fatherId: "DB-2018005",
    motherId: "DB-2017012",
    photo: null,
  },
  {
    id: "DB-2023002",
    breed: "关中驴",
    age: 3,
    status: "观察中",
    statusColor: "warning" as const,
    birthDate: "2020-06-22",
    fatherId: "DB-2017008",
    motherId: "DB-2016003",
    photo: null,
  },
  {
    id: "DB-2023003",
    breed: "德州黑驴",
    age: 5,
    status: "健康",
    statusColor: "success" as const,
    birthDate: "2018-11-10",
    fatherId: "DB-2015002",
    motherId: "DB-2016007",
    photo: null,
  },
  {
    id: "DB-2023004",
    breed: "广灵驴",
    age: 2,
    status: "隔离",
    statusColor: "destructive" as const,
    birthDate: "2021-08-05",
    fatherId: "DB-2018011",
    motherId: "DB-2019004",
    photo: null,
  },
  {
    id: "DB-2023005",
    breed: "佳米驴",
    age: 4,
    status: "健康",
    statusColor: "success" as const,
    birthDate: "2019-12-18",
    fatherId: "DB-2016009",
    motherId: "DB-2017001",
    photo: null,
  },
  {
    id: "DB-2023006",
    breed: "德州黑驴",
    age: 6,
    status: "健康",
    statusColor: "success" as const,
    birthDate: "2017-04-20",
    fatherId: "DB-2014006",
    motherId: "DB-2015010",
    photo: null,
  },
]

const timelineEvents = [
  { date: "2023-12-01", type: "vaccination", label: "疫苗接种", description: "完成口蹄疫疫苗接种" },
  { date: "2023-10-15", type: "breeding", label: "配种记录", description: "与 DB-2020003 完成配种" },
  { date: "2023-08-22", type: "transfer", label: "圈舍调动", description: "从 A 区转移至 B 区" },
  { date: "2023-06-10", type: "vaccination", label: "疫苗接种", description: "完成狂犬病疫苗接种" },
  { date: "2023-04-05", type: "breeding", label: "配种记录", description: "与 DB-2019008 完成配种" },
]

const statusConfig = {
  success: { label: "健康", className: "bg-primary/10 text-primary border-primary/20" },
  warning: { label: "观察中", className: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  destructive: { label: "隔离", className: "bg-destructive/10 text-destructive border-destructive/20" },
}

const eventIcons = {
  vaccination: <Syringe className="h-4 w-4" />,
  transfer: <ArrowRightLeft className="h-4 w-4" />,
  breeding: <Heart className="h-4 w-4" />,
}

export function HerdRegistryView() {
  const [selectedDonkey, setSelectedDonkey] = useState<typeof donkeyRegistry[0] | null>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [breedFilter, setBreedFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const handleRowClick = (donkey: typeof donkeyRegistry[0]) => {
    setSelectedDonkey(donkey)
    setIsDrawerOpen(true)
  }

  const filteredData = donkeyRegistry.filter((donkey) => {
    const matchesBreed = breedFilter === "all" || donkey.breed === breedFilter
    const matchesStatus = statusFilter === "all" || donkey.status === statusFilter
    const matchesSearch = donkey.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donkey.breed.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesBreed && matchesStatus && matchesSearch
  })

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">种驴档案</h2>
          <p className="text-sm text-muted-foreground">管理所有种驴的基础信息、血缘关系和档案记录</p>
        </div>
        <Button className="gap-2" onClick={() => setIsAddModalOpen(true)}>
          <Plus className="h-4 w-4" />
          新增档案
        </Button>
        <AddDonkeyModal open={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="搜索耳号或品种..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={breedFilter} onValueChange={setBreedFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="品种筛选" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部品种</SelectItem>
                  <SelectItem value="德州黑驴">德州黑驴</SelectItem>
                  <SelectItem value="关中驴">关中驴</SelectItem>
                  <SelectItem value="广灵驴">广灵驴</SelectItem>
                  <SelectItem value="佳米驴">佳米驴</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="状态筛选" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="健康">健康</SelectItem>
                  <SelectItem value="观察中">观察中</SelectItem>
                  <SelectItem value="隔离">隔离</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card>
        <CardContent className="p-0">
          <div className="rounded-lg border-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-semibold">耳号 ID</TableHead>
                  <TableHead className="font-semibold">品种</TableHead>
                  <TableHead className="font-semibold">年龄</TableHead>
                  <TableHead className="font-semibold">状态</TableHead>
                  <TableHead className="font-semibold">出生日期</TableHead>
                  <TableHead className="font-semibold">父本 ID</TableHead>
                  <TableHead className="font-semibold">母本 ID</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((donkey) => (
                  <TableRow 
                    key={donkey.id} 
                    className="cursor-pointer hover:bg-muted/30"
                    onClick={() => handleRowClick(donkey)}
                  >
                    <TableCell className="font-medium">{donkey.id}</TableCell>
                    <TableCell>{donkey.breed}</TableCell>
                    <TableCell>{donkey.age} 岁</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={statusConfig[donkey.statusColor].className}
                      >
                        {statusConfig[donkey.statusColor].label}
                      </Badge>
                    </TableCell>
                    <TableCell>{donkey.birthDate}</TableCell>
                    <TableCell className="text-muted-foreground">{donkey.fatherId}</TableCell>
                    <TableCell className="text-muted-foreground">{donkey.motherId}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Detail Drawer */}
      <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <SheetContent className="w-[480px] sm:max-w-[480px] overflow-y-auto">
          {selectedDonkey && (
            <>
              <SheetHeader className="pb-6">
                <SheetTitle className="text-xl">种驴详细档案</SheetTitle>
              </SheetHeader>

              {/* Basic Info Section */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-20 w-20 rounded-lg">
                    <AvatarImage src={selectedDonkey.photo || undefined} />
                    <AvatarFallback className="rounded-lg bg-primary/10 text-primary text-2xl">
                      {selectedDonkey.breed.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <h3 className="text-lg font-semibold">{selectedDonkey.id}</h3>
                    <p className="text-sm text-muted-foreground">{selectedDonkey.breed}</p>
                    <Badge
                      variant="outline"
                      className={statusConfig[selectedDonkey.statusColor].className}
                    >
                      {statusConfig[selectedDonkey.statusColor].label}
                    </Badge>
                  </div>
                </div>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">基本信息</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">出生日期</span>
                      <p className="font-medium">{selectedDonkey.birthDate}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">年龄</span>
                      <p className="font-medium">{selectedDonkey.age} 岁</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">父本 ID</span>
                      <p className="font-medium">{selectedDonkey.fatherId}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">母本 ID</span>
                      <p className="font-medium">{selectedDonkey.motherId}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Timeline Section */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-muted-foreground">事件记录</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative space-y-4">
                      {timelineEvents.map((event, index) => (
                        <div key={index} className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                              {eventIcons[event.type as keyof typeof eventIcons]}
                            </div>
                            {index < timelineEvents.length - 1 && (
                              <div className="w-px flex-1 bg-border my-1" />
                            )}
                          </div>
                          <div className="flex-1 pb-4">
                            <div className="flex items-center justify-between">
                              <span className="font-medium text-sm">{event.label}</span>
                              <span className="text-xs text-muted-foreground">{event.date}</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-0.5">{event.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1">编辑档案</Button>
                  <Button variant="outline" className="flex-1 bg-transparent">打印档案</Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
