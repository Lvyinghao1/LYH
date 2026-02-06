"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Stethoscope, AlertTriangle, Shield } from "lucide-react"

// Status cards data
const statusCards = [
  {
    title: "本月检测数",
    value: "156",
    icon: Stethoscope,
    description: "较上月增加 12%",
    trend: "up",
  },
  {
    title: "异常检出",
    value: "3",
    icon: AlertTriangle,
    description: "需要隔离处理",
    trend: "alert",
  },
  {
    title: "疫苗覆盖率",
    value: "98.5%",
    icon: Shield,
    description: "达标率优秀",
    trend: "success",
  },
]

// Health records mock data
const healthRecords = [
  {
    id: "DB-2023001",
    testItem: "布病",
    testType: "定期",
    result: "阴性",
    resultStatus: "negative",
    treatment: "无",
    inspector: "李兽医",
  },
  {
    id: "DB-2023002",
    testItem: "马传贫",
    testType: "定期",
    result: "阴性",
    resultStatus: "negative",
    treatment: "无",
    inspector: "王兽医",
  },
  {
    id: "DB-2023004",
    testItem: "布病",
    testType: "突发",
    result: "阳性",
    resultStatus: "positive",
    treatment: "隔离观察",
    inspector: "陈兽医",
  },
  {
    id: "DB-2023005",
    testItem: "口蹄疫",
    testType: "定期",
    result: "阴性",
    resultStatus: "negative",
    treatment: "无",
    inspector: "李兽医",
  },
  {
    id: "DB-2023006",
    testItem: "马传贫",
    testType: "定期",
    result: "阴性",
    resultStatus: "negative",
    treatment: "无",
    inspector: "王兽医",
  },
  {
    id: "DB-2023007",
    testItem: "布病",
    testType: "突发",
    result: "可疑",
    resultStatus: "suspect",
    treatment: "复检中",
    inspector: "陈兽医",
  },
  {
    id: "DB-2023008",
    testItem: "狂犬病",
    testType: "定期",
    result: "阴性",
    resultStatus: "negative",
    treatment: "无",
    inspector: "李兽医",
  },
  {
    id: "DB-2023009",
    testItem: "布病",
    testType: "定期",
    result: "阴性",
    resultStatus: "negative",
    treatment: "无",
    inspector: "王兽医",
  },
]

const resultConfig = {
  negative: { label: "阴性", className: "bg-primary/10 text-primary border-primary/20" },
  positive: { label: "阳性", className: "bg-destructive/10 text-destructive border-destructive/20" },
  suspect: { label: "可疑", className: "bg-yellow-100 text-yellow-800 border-yellow-200" },
}

const trendConfig = {
  up: "text-primary",
  alert: "text-destructive",
  success: "text-primary",
}

export function DiseaseControlView() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground">疫病防治</h2>
        <p className="text-sm text-muted-foreground">检测、防疫、隔离管理</p>
      </div>

      {/* Status Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {statusCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <card.icon className={`h-5 w-5 ${trendConfig[card.trend as keyof typeof trendConfig]}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Health Records Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">健康检测记录</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">检测对象 ID</TableHead>
                <TableHead className="font-semibold">检测项目</TableHead>
                <TableHead className="font-semibold">检测类型</TableHead>
                <TableHead className="font-semibold">结果</TableHead>
                <TableHead className="font-semibold">处理措施</TableHead>
                <TableHead className="font-semibold">检疫员</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {healthRecords.map((record, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{record.id}</TableCell>
                  <TableCell>{record.testItem}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={record.testType === "突发" 
                        ? "bg-yellow-50 text-yellow-700 border-yellow-200" 
                        : "bg-muted text-muted-foreground border-border"
                      }
                    >
                      {record.testType}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={resultConfig[record.resultStatus as keyof typeof resultConfig].className}
                    >
                      {record.resultStatus === "negative" && "○ "}
                      {record.resultStatus === "positive" && "● "}
                      {resultConfig[record.resultStatus as keyof typeof resultConfig].label}
                    </Badge>
                  </TableCell>
                  <TableCell>{record.treatment}</TableCell>
                  <TableCell>{record.inspector}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
