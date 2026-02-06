"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { Heart, Baby, Droplets } from "lucide-react"

// Mock data for milk yield chart
const milkYieldData = [
  { month: "1月", yield: 245 },
  { month: "2月", yield: 268 },
  { month: "3月", yield: 312 },
  { month: "4月", yield: 295 },
  { month: "5月", yield: 340 },
  { month: "6月", yield: 378 },
  { month: "7月", yield: 356 },
  { month: "8月", yield: 390 },
  { month: "9月", yield: 412 },
  { month: "10月", yield: 385 },
  { month: "11月", yield: 368 },
  { month: "12月", yield: 345 },
]

// Mock data for breeding records
const breedingRecords = [
  { femaleId: "DB-2023002", maleId: "DB-2022015", method: "人工授精", date: "2024-01-15", operator: "王技术员" },
  { femaleId: "DB-2023006", maleId: "DB-2021008", method: "自然交配", date: "2024-01-12", operator: "李技术员" },
  { femaleId: "DB-2023009", maleId: "DB-2022015", method: "人工授精", date: "2024-01-08", operator: "王技术员" },
  { femaleId: "DB-2022018", maleId: "DB-2021003", method: "人工授精", date: "2024-01-05", operator: "张技术员" },
  { femaleId: "DB-2023001", maleId: "DB-2020012", method: "自然交配", date: "2024-01-02", operator: "李技术员" },
]

// Mock data for foaling records
const foalingRecords = [
  { femaleId: "DB-2022008", foalId: "DB-2024001", birthWeight: "28.5", midwife: "陈兽医" },
  { femaleId: "DB-2022015", foalId: "DB-2024002", birthWeight: "31.2", midwife: "王兽医" },
  { femaleId: "DB-2021006", foalId: "DB-2024003", birthWeight: "26.8", midwife: "陈兽医" },
  { femaleId: "DB-2022003", foalId: "DB-2024004", birthWeight: "29.4", midwife: "李兽医" },
  { femaleId: "DB-2021019", foalId: "DB-2024005", birthWeight: "30.1", midwife: "王兽医" },
]

// Mock data for milk records
const milkRecords = [
  { earId: "DB-2022008", yield: "4.2", recordTime: "2024-01-20 08:30" },
  { earId: "DB-2021015", yield: "3.8", recordTime: "2024-01-20 08:25" },
  { earId: "DB-2022003", yield: "4.5", recordTime: "2024-01-20 08:20" },
  { earId: "DB-2021006", yield: "3.6", recordTime: "2024-01-20 08:15" },
  { earId: "DB-2022018", yield: "4.1", recordTime: "2024-01-20 08:10" },
  { earId: "DB-2021019", yield: "3.9", recordTime: "2024-01-19 17:30" },
  { earId: "DB-2022008", yield: "4.0", recordTime: "2024-01-19 17:25" },
]

const chartConfig = {
  yield: {
    label: "产奶量",
    color: "hsl(var(--primary))",
  },
}

export function ProductionView() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground">生产性能</h2>
        <p className="text-sm text-muted-foreground">配种、产驹、奶量记录管理</p>
      </div>

      {/* Milk Yield Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">泌乳量月度趋势图</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={milkYieldData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  axisLine={{ stroke: 'hsl(var(--border))' }}
                />
                <YAxis 
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  axisLine={{ stroke: 'hsl(var(--border))' }}
                  label={{ value: '产奶量 (kg)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--muted-foreground))' }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line 
                  type="monotone" 
                  dataKey="yield" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Data Tables with Tabs */}
      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="breeding" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="breeding" className="gap-2">
                <Heart className="h-4 w-4" />
                配种记录
              </TabsTrigger>
              <TabsTrigger value="foaling" className="gap-2">
                <Baby className="h-4 w-4" />
                产驹记录
              </TabsTrigger>
              <TabsTrigger value="milk" className="gap-2">
                <Droplets className="h-4 w-4" />
                产奶记录
              </TabsTrigger>
            </TabsList>

            {/* Breeding Records Tab */}
            <TabsContent value="breeding" className="mt-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">母驴 ID</TableHead>
                    <TableHead className="font-semibold">公驴 ID</TableHead>
                    <TableHead className="font-semibold">配种方式</TableHead>
                    <TableHead className="font-semibold">配种日期</TableHead>
                    <TableHead className="font-semibold">操作员</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {breedingRecords.map((record, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{record.femaleId}</TableCell>
                      <TableCell>{record.maleId}</TableCell>
                      <TableCell>{record.method}</TableCell>
                      <TableCell>{record.date}</TableCell>
                      <TableCell>{record.operator}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Foaling Records Tab */}
            <TabsContent value="foaling" className="mt-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">母驴 ID</TableHead>
                    <TableHead className="font-semibold">驹号</TableHead>
                    <TableHead className="font-semibold">出生重 (kg)</TableHead>
                    <TableHead className="font-semibold">接生员</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {foalingRecords.map((record, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{record.femaleId}</TableCell>
                      <TableCell>{record.foalId}</TableCell>
                      <TableCell>{record.birthWeight}</TableCell>
                      <TableCell>{record.midwife}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>

            {/* Milk Records Tab */}
            <TabsContent value="milk" className="mt-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">耳号</TableHead>
                    <TableHead className="font-semibold">产奶量 (kg)</TableHead>
                    <TableHead className="font-semibold">记录时间</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {milkRecords.map((record, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{record.earId}</TableCell>
                      <TableCell>{record.yield}</TableCell>
                      <TableCell>{record.recordTime}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
