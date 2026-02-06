"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { zhCN } from "date-fns/locale"
import { CalendarIcon, Upload } from "lucide-react"

interface AddDonkeyModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddDonkeyModal({ open, onOpenChange }: AddDonkeyModalProps) {
  const [date, setDate] = useState<Date>()
  const [formData, setFormData] = useState({
    earId: "",
    breed: "",
    gender: "公",
    source: "",
  })

  const generateEarId = () => {
    const year = new Date().getFullYear()
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, "0")
    return `DB-${year}${random}`
  }

  const handleSubmit = () => {
    // Handle form submission
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-xl">录入种驴基础信息</DialogTitle>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            {/* 耳号 ID */}
            <div className="space-y-2">
              <Label htmlFor="earId">耳号 ID</Label>
              <Input
                id="earId"
                placeholder={generateEarId()}
                value={formData.earId}
                onChange={(e) => setFormData({ ...formData, earId: e.target.value })}
              />
            </div>

            {/* 品种 */}
            <div className="space-y-2">
              <Label>品种</Label>
              <Select
                value={formData.breed}
                onValueChange={(value) => setFormData({ ...formData, breed: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="请选择品种" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="德州黑驴">德州黑驴</SelectItem>
                  <SelectItem value="关中驴">关中驴</SelectItem>
                  <SelectItem value="广灵驴">广灵驴</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* 性别 */}
            <div className="space-y-2">
              <Label>性别</Label>
              <RadioGroup
                value={formData.gender}
                onValueChange={(value) => setFormData({ ...formData, gender: value })}
                className="flex gap-4 pt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="公" id="male" />
                  <Label htmlFor="male" className="font-normal cursor-pointer">公</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="母" id="female" />
                  <Label htmlFor="female" className="font-normal cursor-pointer">母</Label>
                </div>
              </RadioGroup>
            </div>

            {/* 出生日期 */}
            <div className="space-y-2">
              <Label>出生日期</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal bg-transparent",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "yyyy-MM-dd", { locale: zhCN }) : "选择日期"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* 来源 */}
            <div className="space-y-2">
              <Label>来源</Label>
              <Select
                value={formData.source}
                onValueChange={(value) => setFormData({ ...formData, source: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="请选择来源" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="自繁">自繁</SelectItem>
                  <SelectItem value="购入">购入</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* 照片上传 */}
            <div className="space-y-2">
              <Label>照片上传</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-4 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="h-6 w-6 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">点击或拖拽上传</p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} className="bg-transparent">
            取消
          </Button>
          <Button onClick={handleSubmit}>
            确认录入
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
