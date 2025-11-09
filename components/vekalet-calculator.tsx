"use client"

import type React from "react"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Calculator, Scale, Search } from "lucide-react"

type MainOption = "davalar" | "icra" | "maktu" | null
type CourtType =
  | "icra-mahkemeleri"
  | "sulh-hukuk"
  | "sulh-ceza"
  | "asliye"
  | "tuketici"
  | "fikri-sinai"
  | "idare-durusmali"
  | "idare-durusmasiz"
  | null

type MaktuCaseType = string | null

interface CalculationResult {
  totalFee: number
  courtType: string
  breakdown: Array<{ range: string; percentage: string; amount: number }>
  maktuMinimum?: number
  usedMaktuFee?: boolean
}

interface MaktuResult {
  fee: number
  caseType: string
}

export function VekaletCalculator() {
  const [amount, setAmount] = useState("")
  const [mainOption, setMainOption] = useState<MainOption>(null)
  const [courtType, setCourtType] = useState<CourtType>(null)
  const [maktuCaseType, setMaktuCaseType] = useState<MaktuCaseType>(null)
  const [totalPercentage, setTotalPercentage] = useState("")
  const [additionalPercentage, setAdditionalPercentage] = useState("")
  const [result, setResult] = useState<CalculationResult | null>(null)
  const [maktuResult, setMaktuResult] = useState<MaktuResult | null>(null)
  const [exceeds25Percent, setExceeds25Percent] = useState(false)
  const [belowTariffPercent, setBelowTariffPercent] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const courtOptions = [
    { value: "icra-mahkemeleri", label: "İcra Mahkemeleri" },
    { value: "sulh-hukuk", label: "Sulh Hukuk Mahkemeleri" },
    { value: "sulh-ceza", label: "Sulh Ceza / İnfaz Hakimlikleri" },
    { value: "asliye", label: "Asliye Mahkemeleri" },
    { value: "tuketici", label: "Tüketici Mahkemeleri" },
    { value: "fikri-sinai", label: "Fikri ve Sınai Haklar Mahkemeleri" },
    { value: "idare-durusmali", label: "İdare ve Vergi Mahkemeleri – Duruşmalı" },
    { value: "idare-durusmasiz", label: "İdare ve Vergi Mahkemeleri – Duruşmasız" },
  ]

  const maktuOptions = [
    { value: "icra-takip", label: "İcra Dairelerinde yapılan takipler için", fee: 9000 },
    { value: "icra-mahkeme-is", label: "İcra Mahkemelerinde takip edilen işler için", fee: 11000 },
    { value: "icra-mahkeme-dava", label: "İcra Mahkemelerinde takip edilen dava ve duruşmalı işler için", fee: 18000 },
    { value: "tahliye-takip", label: "Tahliyeye ilişkin icra takipleri için", fee: 20000 },
    { value: "icra-mahkeme-ceza", label: "İcra Mahkemelerinde takip edilen ceza işleri için", fee: 15000 },
    {
      value: "cocuk-teslim",
      label:
        "Çocuk teslimi ve çocukla kişisel ilişki kurulmasına dair ilam ve tedbir kararlarının yerine getirilmesine muhalefetten kaynaklanan işler",
      fee: 16000,
    },
    { value: "ceza-sorusturma", label: "Ceza soruşturma evresinde takip edilen işler için", fee: 11000 },
    { value: "sulh-hukuk-maktu", label: "Sulh Hukuk Mahkemelerinde takip edilen davalar için", fee: 30000 },
    {
      value: "sulh-ceza-maktu",
      label: "Sulh Ceza Hakimlikleri ve infaz hakimliklerinde takip edilen işler için",
      fee: 18000,
    },
    { value: "asliye-maktu", label: "Asliye Mahkemelerinde takip edilen davalar için", fee: 45000 },
    { value: "tuketici-maktu", label: "Tüketici Mahkemelerinde takip edilen davalar için", fee: 22500 },
    { value: "fikri-sinai-maktu", label: "Fikri Sınai Haklar Mahkemelerindeki davalar için", fee: 55000 },
    { value: "agir-ceza", label: "Ağır Ceza Mahkemelerinde takip edilen davalar için", fee: 65000 },
    { value: "cocuk-mahkeme", label: "Çocuk Mahkemelerinde takip edilen davalar için", fee: 45000 },
    { value: "cocuk-agir-ceza", label: "Çocuk Ağır Ceza Mahkemelerinde takip edilen davalar", fee: 65000 },
    {
      value: "askerlik-disiplin",
      label: "Askerlik Kanunu uyarınca Disiplin Kurullarında takip edilen davalar için",
      fee: 27000,
    },
    {
      value: "idare-durusmasiz-maktu",
      label: "İdare ve Vergi Mahkemelerinde takip edilen davalar için - Duruşmasız",
      fee: 30000,
    },
    {
      value: "idare-durusmali-maktu",
      label: "İdare ve Vergi Mahkemelerinde takip edilen davalar için - Duruşmalı",
      fee: 40000,
    },
    { value: "bolge-ilk-derece", label: "Bölge Adliye Mahkemeleri - İlk derecede", fee: 35000 },
    { value: "bolge-istinaf", label: "Bölge Adliye Mahkemeleri - İstinaf yolu ile", fee: 22000 },
    { value: "bolge-istinaf-durusmali", label: "Bölge Adliye Mahkemeleri - İstinaf yolu ile duruşmalı", fee: 42000 },
    { value: "yargitay-ilk-derece", label: "Yargıtay ilk derece işler için", fee: 65000 },
    { value: "danistay-durusmasiz", label: "Danıştay'da ilk derecede görülen davalar için - Duruşmasız", fee: 40000 },
    { value: "danistay-durusmali", label: "Danıştay'da ilk derecede görülen davalar için - Duruşmalı", fee: 65000 },
    {
      value: "temyiz-durusma",
      label: "Yargıtay, Danıştay ve Sayıştay'da temyiz yolu ile görülen işlerin duruşması için",
      fee: 40000,
    },
    { value: "uyusmazlik", label: "Uyuşmazlık Mahkemesindeki davalar için", fee: 40000 },
    {
      value: "anayasa-yuce-divan",
      label: "Anayasa Mahkemesinde görülen davalar için - Yüce Divan sıfatı ile",
      fee: 120000,
    },
    {
      value: "anayasa-bireysel-durusmasiz",
      label: "Anayasa Mahkemesinde görülen davalar için - Bireysel Başvuru duruşmasız",
      fee: 40000,
    },
    {
      value: "anayasa-bireysel-durusmali",
      label: "Anayasa Mahkemesinde görülen davalar için - Bireysel Başvuru duruşmalı",
      fee: 80000,
    },
  ]

  const courtMaktuFees: Record<string, number> = {
    "icra-mahkemeleri": 18000,
    "sulh-hukuk": 30000,
    "sulh-ceza": 18000,
    asliye: 45000,
    tuketici: 22500,
    "fikri-sinai": 55000,
    "idare-durusmali": 40000,
    "idare-durusmasiz": 30000,
  }

  const calculateFee = () => {
    if (mainOption === "maktu") {
      if (!maktuCaseType) {
        alert("Lütfen dava türünü seçiniz")
        return
      }

      const selectedCase = maktuOptions.find((opt) => opt.value === maktuCaseType)
      if (selectedCase) {
        setMaktuResult({
          fee: selectedCase.fee,
          caseType: selectedCase.label,
        })
        setResult(null)
      }
      return
    }

    const numAmount = Number.parseFloat(amount.replace(/\./g, "").replace(",", "."))

    if (!numAmount || numAmount <= 0) {
      alert("Lütfen geçerli bir tutar giriniz")
      return
    }

    if (!mainOption) {
      alert("Lütfen bir seçenek seçiniz")
      return
    }

    if (mainOption === "davalar" && !courtType) {
      alert("Lütfen mahkeme türünü seçiniz")
      return
    }

    let courtName = ""
    let totalFee = 0
    const breakdown: Array<{ range: string; percentage: string; amount: number }> = []

    const brackets = [
      { limit: 500000, rate: 0.16, label: "İlk 500.000,00 TL için" },
      { limit: 600000, rate: 0.15, label: "Sonra gelen 600.000,00 TL için" },
      { limit: 1200000, rate: 0.14, label: "Sonra gelen 1.200.000,00 TL için" },
      { limit: 1200000, rate: 0.13, label: "Sonra gelen 1.200.000,00 TL için" },
      { limit: 1800000, rate: 0.11, label: "Sonra gelen 1.800.000,00 TL için" },
      { limit: 2400000, rate: 0.08, label: "Sonra gelen 2.400.000,00 TL için" },
      { limit: 3000000, rate: 0.05, label: "Sonra gelen 3.000.000,00 TL için" },
      { limit: 3600000, rate: 0.03, label: "Sonra gelen 3.600.000,00 TL için" },
      { limit: 4200000, rate: 0.02, label: "Sonra gelen 4.200.000,00 TL için" },
      { limit: Number.POSITIVE_INFINITY, rate: 0.01, label: "18.600.000,00 TL'den yukarısı için" },
    ]

    if (mainOption === "icra") {
      courtName = "İcra Takipleri"
    } else if (mainOption === "davalar") {
      switch (courtType) {
        case "icra-mahkemeleri":
          courtName = "İcra Mahkemeleri"
          break
        case "sulh-hukuk":
          courtName = "Sulh Hukuk Mahkemeleri"
          break
        case "sulh-ceza":
          courtName = "Sulh Ceza / İnfaz Hakimlikleri"
          break
        case "asliye":
          courtName = "Asliye Mahkemeleri"
          break
        case "tuketici":
          courtName = "Tüketici Mahkemeleri"
          break
        case "fikri-sinai":
          courtName = "Fikri ve Sınai Haklar Mahkemeleri"
          break
        case "idare-durusmali":
          courtName = "İdare ve Vergi Mahkemeleri – Duruşmalı"
          break
        case "idare-durusmasiz":
          courtName = "İdare ve Vergi Mahkemeleri – Duruşmasız"
          break
      }
    }

    let remainingAmount = numAmount

    for (const bracket of brackets) {
      if (remainingAmount <= 0) break

      const bracketAmount = Math.min(remainingAmount, bracket.limit)
      const bracketFee = bracketAmount * bracket.rate

      if (bracketFee > 0) {
        breakdown.push({
          range: bracket.label,
          percentage: `%${(bracket.rate * 100).toFixed(bracket.rate >= 0.01 ? 0 : 1)}`,
          amount: bracketFee,
        })
        totalFee += bracketFee
      }

      remainingAmount -= bracketAmount
    }

    let usedMaktuFee = false
    let maktuMinimum: number | undefined

    if (mainOption === "davalar" && courtType) {
      const maktuFee = courtMaktuFees[courtType]
      if (maktuFee && totalFee < maktuFee) {
        maktuMinimum = maktuFee
        totalFee = maktuFee
        usedMaktuFee = true
      }
    }

    setResult({
      totalFee,
      courtType: courtName,
      breakdown,
      maktuMinimum,
      usedMaktuFee,
    })
    setMaktuResult(null)
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
      minimumFractionDigits: 2,
    }).format(value)
  }

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value
    value = value.replace(/[^\d,]/g, "")
    const parts = value.split(",")
    if (parts.length > 2) {
      value = parts[0] + "," + parts.slice(1).join("")
    }
    if (parts.length === 2 && parts[1].length > 2) {
      value = parts[0] + "," + parts[1].slice(0, 2)
    }
    if (parts[0]) {
      const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".")
      value = parts.length === 2 ? integerPart + "," + parts[1] : integerPart
    }
    setAmount(value)
  }

  const handleAdditionalPercentageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value
    value = value.replace(/[^\d,]/g, "")
    const parts = value.split(",")
    if (parts.length > 2) {
      value = parts[0] + "," + parts.slice(1).join("")
    }
    if (parts.length === 2 && parts[1].length > 2) {
      value = parts[0] + "," + parts[1].slice(0, 2)
    }
    const numValue = Number.parseFloat(value.replace(",", "."))

    if (result && amount) {
      const caseValue = Number.parseFloat(amount.replace(/\./g, "").replace(",", "."))
      const baseFee = result.usedMaktuFee ? result.totalFee : result.totalFee
      const additionalAmount = (baseFee * numValue) / 100
      const totalFee = baseFee + additionalAmount
      const maxAllowedFee = caseValue * 0.25

      if (totalFee > maxAllowedFee) {
        const maxAdditionalAmount = maxAllowedFee - baseFee
        const maxAdditionalPercentage = (maxAdditionalAmount / baseFee) * 100
        alert(`Ek yüzde maksimum %${maxAdditionalPercentage.toFixed(2)} olabilir (dava değerinin %25 sınırı)`)
        return
      }
    }

    if (maktuResult) {
      // For maktu fees, no 25% limit applies
    }

    setAdditionalPercentage(value)
    setExceeds25Percent(false)
    setBelowTariffPercent(false)
  }

  const calculateFinalFee = (baseFee: number) => {
    if (!additionalPercentage) return baseFee

    const percentage = Number.parseFloat(additionalPercentage.replace(",", "."))
    if (isNaN(percentage) || percentage <= 0) return baseFee

    const additionalAmount = (baseFee * percentage) / 100
    return baseFee + additionalAmount
  }

  const getMaxAdditionalPercentage = (tariffFee: number, caseValue: number) => {
    const maxAllowedFee = caseValue * 0.25
    const maxAdditionalAmount = maxAllowedFee - tariffFee
    const maxAdditionalPercentage = (maxAdditionalAmount / tariffFee) * 100
    return maxAdditionalPercentage.toFixed(2)
  }

  const getTariffPercentage = (tariffFee: number, caseValue: number) => {
    return ((tariffFee / caseValue) * 100).toFixed(2)
  }

  const filteredMaktuOptions = maktuOptions.filter((option) =>
    option.label.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-primary/10 p-4">
              <Scale className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="mb-2 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Vekalet Ücreti Hesaplama Aracı
          </h1>
          <p className="text-pretty text-muted-foreground">2026 Avukatlık Asgari Ücret Tarifesi'ne göre hesaplama</p>
        </div>

        <Card className="overflow-hidden shadow-lg">
          <div className="space-y-6 p-6 md:p-8">
            {mainOption !== "maktu" && (
              <div className="space-y-2">
                <Label htmlFor="amount" className="text-base font-semibold">
                  Tutar (₺)
                </Label>
                <Input
                  id="amount"
                  type="text"
                  placeholder="Örn: 100.000,00"
                  value={amount}
                  onChange={handleAmountChange}
                  className="h-12 text-lg"
                />
                <p className="text-sm text-muted-foreground">Kuruş dahil girebilirsiniz (Örn: 1.234,56)</p>
              </div>
            )}

            <div className="space-y-3">
              <Label className="text-base font-semibold">Dava Türü</Label>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => {
                    setMainOption("davalar")
                    setCourtType(null)
                    setMaktuCaseType(null)
                    setResult(null)
                    setMaktuResult(null)
                  }}
                  className={`group relative overflow-hidden rounded-lg border-2 p-4 text-left transition-all ${
                    mainOption === "davalar"
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-border bg-card hover:border-primary/50 hover:bg-accent/50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 h-5 w-5 rounded-full border-2 transition-all ${
                        mainOption === "davalar" ? "border-primary bg-primary" : "border-muted-foreground/30"
                      }`}
                    >
                      {mainOption === "davalar" && (
                        <div className="h-full w-full rounded-full bg-primary-foreground scale-50" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-card-foreground">Konusu Para Olan Davalar İçin</div>
                      <div className="mt-1 text-sm text-muted-foreground">Mahkeme türü seçimi gereklidir</div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setMainOption("icra")
                    setCourtType(null)
                    setMaktuCaseType(null)
                    setResult(null)
                    setMaktuResult(null)
                  }}
                  className={`group relative overflow-hidden rounded-lg border-2 p-4 text-left transition-all ${
                    mainOption === "icra"
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-border bg-card hover:border-primary/50 hover:bg-accent/50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 h-5 w-5 rounded-full border-2 transition-all ${
                        mainOption === "icra" ? "border-primary bg-primary" : "border-muted-foreground/30"
                      }`}
                    >
                      {mainOption === "icra" && (
                        <div className="h-full w-full rounded-full bg-primary-foreground scale-50" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-card-foreground">İcra Takipleri İçin</div>
                      <div className="mt-1 text-sm text-muted-foreground">Doğrudan hesaplama yapılır</div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setMainOption("maktu")
                    setCourtType(null)
                    setMaktuCaseType(null)
                    setResult(null)
                    setMaktuResult(null)
                  }}
                  className={`group relative overflow-hidden rounded-lg border-2 p-4 text-left transition-all sm:col-span-2 ${
                    mainOption === "maktu"
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-border bg-card hover:border-primary/50 hover:bg-accent/50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 h-5 w-5 rounded-full border-2 transition-all ${
                        mainOption === "maktu" ? "border-primary bg-primary" : "border-muted-foreground/30"
                      }`}
                    >
                      {mainOption === "maktu" && (
                        <div className="h-full w-full rounded-full bg-primary-foreground scale-50" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-card-foreground">Maktu (Konusu Para Olmayan Davalar İçin)</div>
                      <div className="mt-1 text-sm text-muted-foreground">Sabit ücret tarifesi uygulanır</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {mainOption === "davalar" && (
              <div className="animate-in fade-in slide-in-from-top-4 space-y-3 duration-300">
                <Label className="text-base font-semibold">Mahkeme Türü</Label>
                <div className="grid gap-2">
                  {courtOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setCourtType(option.value as CourtType)
                        setResult(null)
                      }}
                      className={`rounded-lg border-2 p-3 text-left transition-all ${
                        courtType === option.value
                          ? "border-primary bg-primary/5 shadow-sm"
                          : "border-border bg-card hover:border-primary/50 hover:bg-accent/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-4 w-4 rounded-full border-2 transition-all ${
                            courtType === option.value ? "border-primary bg-primary" : "border-muted-foreground/30"
                          }`}
                        >
                          {courtType === option.value && (
                            <div className="h-full w-full rounded-full bg-primary-foreground scale-50" />
                          )}
                        </div>
                        <span className="font-medium text-card-foreground">{option.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mainOption === "maktu" && (
              <div className="animate-in fade-in slide-in-from-top-4 space-y-3 duration-300">
                <Label className="text-base font-semibold">Dava/İş Türü</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Dava türünde ara..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="max-h-96 overflow-y-auto rounded-lg border-2 border-border">
                  <div className="divide-y divide-border">
                    {filteredMaktuOptions.length > 0 ? (
                      filteredMaktuOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setMaktuCaseType(option.value)
                            setMaktuResult(null)
                          }}
                          className={`w-full p-3 text-left transition-all ${
                            maktuCaseType === option.value ? "bg-primary/5" : "bg-card hover:bg-accent/50"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3 flex-1">
                              <div
                                className={`mt-0.5 h-4 w-4 flex-shrink-0 rounded-full border-2 transition-all ${
                                  maktuCaseType === option.value
                                    ? "border-primary bg-primary"
                                    : "border-muted-foreground/30"
                                }`}
                              >
                                {maktuCaseType === option.value && (
                                  <div className="h-full w-full rounded-full bg-primary-foreground scale-50" />
                                )}
                              </div>
                              <span className="text-sm font-medium text-card-foreground">{option.label}</span>
                            </div>
                            <span className="text-sm font-bold text-primary whitespace-nowrap">
                              {formatCurrency(option.fee)}
                            </span>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="p-6 text-center text-muted-foreground">
                        <p>Arama sonucu bulunamadı</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            <Button
              onClick={calculateFee}
              size="lg"
              className="h-14 w-full text-lg font-semibold shadow-md transition-all hover:shadow-lg text-background"
            >
              <Calculator className="mr-2 h-5 w-5" />
              HESAPLA
            </Button>

            {(result || maktuResult) && (
              <div className="animate-in fade-in slide-in-from-top-4 space-y-2 duration-300">
                <Label htmlFor="additionalPercentage" className="text-base font-semibold">
                  Tarife Ücreti Üzerine Eklenecek Yüzde (İsteğe Bağlı)
                </Label>
                <Input
                  id="additionalPercentage"
                  type="text"
                  placeholder="Örn: 5,00"
                  value={additionalPercentage}
                  onChange={handleAdditionalPercentageChange}
                  className="h-12 text-lg"
                />
                <p className="text-sm text-muted-foreground">
                  Tarife ücreti üzerine eklemek istediğiniz yüzdeyi giriniz (örn: %5 eklemek için 5 yazın)
                </p>
                {result && !result.usedMaktuFee && amount && (
                  <div className="rounded-lg bg-blue-50 dark:bg-blue-950/20 border-2 border-blue-200 dark:border-blue-800 p-3 text-sm space-y-1">
                    <p className="text-pretty text-blue-900 dark:text-blue-100 font-medium">
                      <strong>Minimum Ücret (Tarife):</strong> {formatCurrency(result.totalFee)} (Dava değerinin %
                      {getTariffPercentage(
                        result.totalFee,
                        Number.parseFloat(amount.replace(/\./g, "").replace(",", ".")),
                      )}
                      )
                    </p>
                    <p className="text-pretty text-blue-900 dark:text-blue-100 font-medium">
                      <strong>Maksimum Ücret:</strong>{" "}
                      {formatCurrency(Number.parseFloat(amount.replace(/\./g, "").replace(",", ".")) * 0.25)} (Dava
                      değerinin %25)
                    </p>
                    <p className="text-pretty text-blue-900 dark:text-blue-100 font-medium">
                      <strong>Maksimum Eklenebilecek Yüzde:</strong> %
                      {getMaxAdditionalPercentage(
                        result.totalFee,
                        Number.parseFloat(amount.replace(/\./g, "").replace(",", ".")),
                      )}
                    </p>
                  </div>
                )}
                {exceeds25Percent && (
                  <div className="rounded-lg bg-amber-50 dark:bg-amber-950/20 border-2 border-amber-200 dark:border-amber-800 p-3 text-sm">
                    <p className="text-pretty text-amber-900 dark:text-amber-100 font-medium">
                      ⚠️ Toplam ücret, dava değerinin %25'ini aşamaz. Hesaplama otomatik olarak %25 ile
                      sınırlandırılmıştır.
                    </p>
                  </div>
                )}
              </div>
            )}

            {result && (
              <div className="animate-in fade-in slide-in-from-bottom-4 space-y-4 rounded-lg border-2 border-primary/20 bg-primary/5 p-6 duration-300">
                <div className="text-center">
                  <div className="mb-2 text-sm font-medium text-muted-foreground">{result.courtType}</div>
                  <div className="mb-4 text-2xl font-bold text-foreground">Hesaplanan Vekalet Ücreti</div>
                </div>

                {result.usedMaktuFee ? (
                  <div className="overflow-hidden rounded-lg bg-card shadow-sm">
                    <div className="p-6 text-center">
                      <div className="text-sm font-medium text-muted-foreground mb-2">Maktu Asgari Ücret</div>
                      <div className="text-4xl font-bold text-primary">{formatCurrency(result.totalFee)}</div>
                      {additionalPercentage && Number.parseFloat(additionalPercentage.replace(",", ".")) > 0 && (
                        <>
                          <div className="mt-4 text-sm font-medium text-muted-foreground">
                            Ek Yüzde: %{additionalPercentage}
                          </div>
                          <div className="mt-2 text-2xl font-bold text-foreground">
                            Toplam: {formatCurrency(calculateFinalFee(result.totalFee))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-lg bg-card shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-muted/50">
                          <tr>
                            <th className="p-3 text-left font-semibold">Tutar Aralığı</th>
                            <th className="p-3 text-center font-semibold">Yüzde</th>
                            <th className="p-3 text-right font-semibold">Ücret (TL)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {result.breakdown.map((item, index) => (
                            <tr key={index} className="hover:bg-muted/30">
                              <td className="p-3 text-left">{item.range}</td>
                              <td className="p-3 text-center font-medium">{item.percentage}</td>
                              <td className="p-3 text-right font-medium">{formatCurrency(item.amount)}</td>
                            </tr>
                          ))}
                          <tr className="bg-primary/10 font-bold">
                            <td className="p-3 text-left" colSpan={2}>
                              TARİFE ÜCRETİ (ASGARİ)
                            </td>
                            <td className="p-3 text-right text-lg">{formatCurrency(result.totalFee)}</td>
                          </tr>
                          {additionalPercentage && Number.parseFloat(additionalPercentage.replace(",", ".")) > 0 && (
                            <>
                              {(() => {
                                const caseValue = Number.parseFloat(amount.replace(/\./g, "").replace(",", "."))
                                const requestedFee = calculateFinalFee(result.totalFee)
                                const additionalAmount = requestedFee - result.totalFee

                                return additionalAmount > 0 ? (
                                  <>
                                    <tr className="bg-muted/30">
                                      <td className="p-3 text-left" colSpan={2}>
                                        Ek Ücret (Tarife Ücreti Üzerine %{additionalPercentage})
                                      </td>
                                      <td className="p-3 text-right font-medium">{formatCurrency(additionalAmount)}</td>
                                    </tr>
                                    <tr className="bg-primary/20 font-bold">
                                      <td className="p-3 text-left" colSpan={2}>
                                        TOPLAM ÜCRET
                                      </td>
                                      <td className="p-3 text-right text-xl text-primary">
                                        {formatCurrency(requestedFee)}
                                      </td>
                                    </tr>
                                  </>
                                ) : null
                              })()}
                            </>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <div className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground space-y-2">
                  <p className="text-pretty">
                    <strong>Önemli Bilgiler:</strong>
                  </p>
                  <p className="text-pretty">• Vekalet ücretini taraflar kendi arasında serbestçe kararlaştırabilir.</p>
                  <p className="text-pretty">
                    • Vekalet ücreti hiçbir şekilde Avukatlık Asgari Ücret Tarifesi'nden (AAÜT) az olamaz.
                  </p>
                  <p className="text-pretty">• Nispi vekalet ücreti dava değerinin %25'inden fazla olamaz.</p>
                  <p className="text-pretty mt-2">
                    * Bu hesaplama 3 Kasım 2025 tarihli Resmi Gazete'de yayımlanan 2026 Avukatlık Asgari Ücret
                    Tarifesi'ne göre yapılmıştır.
                  </p>
                </div>
              </div>
            )}

            {maktuResult && (
              <div className="animate-in fade-in slide-in-from-bottom-4 space-y-4 rounded-lg border-2 border-primary/20 bg-primary/5 p-6 duration-300">
                <div className="text-center">
                  <div className="mb-2 text-sm font-medium text-muted-foreground">Maktu Vekalet Ücreti</div>
                  <div className="mb-4 text-lg font-bold text-foreground">{maktuResult.caseType}</div>
                </div>

                <div className="overflow-hidden rounded-lg bg-card shadow-sm">
                  <div className="p-6 text-center">
                    <div className="text-sm font-medium text-muted-foreground mb-2">Tarife Ücreti (Asgari)</div>
                    <div className="text-4xl font-bold text-primary">{formatCurrency(maktuResult.fee)}</div>
                    {additionalPercentage && Number.parseFloat(additionalPercentage.replace(",", ".")) > 0 && (
                      <>
                        <div className="mt-4 text-sm font-medium text-muted-foreground">
                          Ek Yüzde: %{additionalPercentage}
                        </div>
                        <div className="mt-2 text-2xl font-bold text-foreground">
                          Toplam:{" "}
                          {formatCurrency(
                            maktuResult.fee * (1 + Number.parseFloat(additionalPercentage.replace(",", ".")) / 100),
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground space-y-2">
                  <p className="text-pretty">
                    <strong>Önemli Bilgiler:</strong>
                  </p>
                  <p className="text-pretty">• Vekalet ücretini taraflar kendi arasında serbestçe kararlaştırabilir.</p>
                  <p className="text-pretty">
                    • Vekalet ücreti hiçbir şekilde Avukatlık Asgari Ücret Tarifesi'nden (AAÜT) az olamaz.
                  </p>
                  <p className="text-pretty mt-2">
                    * Bu ücret 3 Kasım 2025 tarihli Resmi Gazete'de yayımlanan 2026 Avukatlık Asgari Ücret Tarifesi'ne
                    göre belirlenmiştir.
                  </p>
                  <p className="text-pretty">
                    * Maktu ücret, konusu para olmayan davalar için belirlenen sabit ücrettir.
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p className="text-pretty">
            Bu araç bilgilendirme amaçlıdır. Kesin ücret için bir avukata danışmanız önerilir.
          </p>
        </div>
      </div>
    </div>
  )
}
