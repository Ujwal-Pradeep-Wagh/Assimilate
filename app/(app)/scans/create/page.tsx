"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, ArrowRight, Play } from "lucide-react"
import Link from "next/link"

export default function CreateScanPage() {
  const [step, setStep] = useState(1)

  const steps = [
    { id: 1, name: "Select Assets" },
    { id: 2, name: "Select Policy" },
    { id: 3, name: "Credentials" },
    { id: 4, name: "Schedule" },
    { id: 5, name: "Review" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/scans">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create Compliance Scan</h1>
          <p className="text-muted-foreground">Configure and schedule a new compliance scan</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {steps.map((s, index) => (
          <div key={s.id} className="flex flex-1 items-center">
            <div className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                  step >= s.id ? "border-primary bg-primary text-primary-foreground" : "border-muted bg-background"
                }`}
              >
                {s.id}
              </div>
              <span className={`text-sm font-medium ${step >= s.id ? "text-foreground" : "text-muted-foreground"}`}>
                {s.name}
              </span>
            </div>
            {index < steps.length - 1 && <Separator className="mx-4 flex-1" />}
          </div>
        ))}
      </div>

      {/* Step Content */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Select Assets</CardTitle>
            <CardDescription>Choose which assets to scan for compliance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Filter by Environment</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="prod" defaultChecked />
                  <label
                    htmlFor="prod"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Production (456 assets)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="qa" />
                  <label
                    htmlFor="qa"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    QA (234 assets)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="dev" />
                  <label
                    htmlFor="dev"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Development (594 assets)
                  </label>
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Filter by Operating System</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="linux" defaultChecked />
                  <label
                    htmlFor="linux"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Linux (842 assets)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="windows" defaultChecked />
                  <label
                    htmlFor="windows"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Windows (442 assets)
                  </label>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-muted p-4">
              <p className="text-sm font-medium">Selected Assets: 456</p>
              <p className="text-xs text-muted-foreground">Production Linux and Windows servers</p>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Select Policy Pack</CardTitle>
            <CardDescription>Choose the compliance policy to apply</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup defaultValue="cis-linux">
              <div className="space-y-3">
                <div className="flex items-center space-x-2 rounded-lg border p-4">
                  <RadioGroupItem value="cis-linux" id="cis-linux" />
                  <label htmlFor="cis-linux" className="flex-1 cursor-pointer">
                    <div className="font-medium">CIS Ubuntu Linux 22.04 LTS Benchmark v1.0.0</div>
                    <div className="text-sm text-muted-foreground">
                      97 controls · Industry standard security baseline
                    </div>
                  </label>
                </div>
                <div className="flex items-center space-x-2 rounded-lg border p-4">
                  <RadioGroupItem value="cis-windows" id="cis-windows" />
                  <label htmlFor="cis-windows" className="flex-1 cursor-pointer">
                    <div className="font-medium">CIS Microsoft Windows Server 2022 Benchmark v2.0.0</div>
                    <div className="text-sm text-muted-foreground">156 controls · Windows security hardening</div>
                  </label>
                </div>
                <div className="flex items-center space-x-2 rounded-lg border p-4">
                  <RadioGroupItem value="custom" id="custom" />
                  <label htmlFor="custom" className="flex-1 cursor-pointer">
                    <div className="font-medium">Custom Security Baseline v2.1</div>
                    <div className="text-sm text-muted-foreground">
                      45 controls · Organization-specific requirements
                    </div>
                  </label>
                </div>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Select Credentials</CardTitle>
            <CardDescription>Choose credentials for asset access</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup defaultValue="ssh-prod">
              <div className="space-y-3">
                <div className="flex items-center space-x-2 rounded-lg border p-4">
                  <RadioGroupItem value="ssh-prod" id="ssh-prod" />
                  <label htmlFor="ssh-prod" className="flex-1 cursor-pointer">
                    <div className="font-medium">SSH Production Key</div>
                    <div className="text-sm text-muted-foreground">For Linux servers · Last used 2 hours ago</div>
                  </label>
                </div>
                <div className="flex items-center space-x-2 rounded-lg border p-4">
                  <RadioGroupItem value="winrm-prod" id="winrm-prod" />
                  <label htmlFor="winrm-prod" className="flex-1 cursor-pointer">
                    <div className="font-medium">WinRM Service Account</div>
                    <div className="text-sm text-muted-foreground">For Windows servers · Last used 5 hours ago</div>
                  </label>
                </div>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>
      )}

      {step === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Schedule Scan</CardTitle>
            <CardDescription>Configure when the scan should run</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup defaultValue="now">
              <div className="space-y-3">
                <div className="flex items-center space-x-2 rounded-lg border p-4">
                  <RadioGroupItem value="now" id="now" />
                  <label htmlFor="now" className="flex-1 cursor-pointer">
                    <div className="font-medium">Run Now</div>
                    <div className="text-sm text-muted-foreground">Start the scan immediately</div>
                  </label>
                </div>
                <div className="flex items-center space-x-2 rounded-lg border p-4">
                  <RadioGroupItem value="scheduled" id="scheduled" />
                  <label htmlFor="scheduled" className="flex-1 cursor-pointer">
                    <div className="font-medium">Scheduled</div>
                    <div className="text-sm text-muted-foreground">Run on a recurring schedule</div>
                  </label>
                </div>
              </div>
            </RadioGroup>

            <div className="mt-4 space-y-2">
              <Label htmlFor="scanName">Scan Name</Label>
              <Input id="scanName" placeholder="e.g., Production Linux Servers - Weekly Scan" />
            </div>
          </CardContent>
        </Card>
      )}

      {step === 5 && (
        <Card>
          <CardHeader>
            <CardTitle>Review & Launch</CardTitle>
            <CardDescription>Verify scan configuration before starting</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <h4 className="text-sm font-semibold">Scan Configuration</h4>
                <div className="space-y-1 rounded-lg border p-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Scan Name</span>
                    <span className="font-medium">Production Linux Servers - Weekly Scan</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Assets Selected</span>
                    <span className="font-medium">456 assets</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Policy Pack</span>
                    <span className="font-medium">CIS Ubuntu Linux 22.04 LTS Benchmark v1.0.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Credentials</span>
                    <span className="font-medium">SSH Production Key</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Schedule</span>
                    <span className="font-medium">Run Now</span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-blue-500/10 p-4">
                <p className="text-sm font-medium text-blue-500">Ready to Launch</p>
                <p className="text-xs text-muted-foreground">
                  This scan will start immediately and may take several minutes to complete depending on the number of
                  assets.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>
        {step < 5 ? (
          <Button onClick={() => setStep(Math.min(5, step + 1))}>
            Next
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button>
            <Play className="mr-2 h-4 w-4" />
            Launch Scan
          </Button>
        )}
      </div>
    </div>
  )
}
