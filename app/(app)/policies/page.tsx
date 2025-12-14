import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, FileCheck, Shield } from "lucide-react"
import Link from "next/link"

const policies = [
  {
    id: "1",
    name: "CIS Ubuntu Linux 22.04 LTS Benchmark",
    version: "v1.0.0",
    type: "CIS",
    controls: 97,
    description: "Industry standard security baseline for Ubuntu Linux 22.04 LTS servers",
    lastUpdated: "Dec 1, 2024",
  },
  {
    id: "2",
    name: "CIS Microsoft Windows Server 2022 Benchmark",
    version: "v2.0.0",
    type: "CIS",
    controls: 156,
    description: "Comprehensive security configuration guide for Windows Server 2022",
    lastUpdated: "Nov 15, 2024",
  },
  {
    id: "3",
    name: "Custom Security Baseline",
    version: "v2.1",
    type: "Custom",
    controls: 45,
    description: "Organization-specific security requirements and compliance checks",
    lastUpdated: "Jan 5, 2025",
  },
  {
    id: "4",
    name: "PCI-DSS Compliance Policy",
    version: "v3.2.1",
    type: "PCI-DSS",
    controls: 78,
    description: "Payment Card Industry Data Security Standard compliance controls",
    lastUpdated: "Oct 20, 2024",
  },
]

export default function PoliciesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Policy Management</h1>
          <p className="text-muted-foreground">Compliance policies and security baselines</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Policy
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Policies</CardTitle>
            <FileCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Active policy packs</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Controls</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">876</div>
            <p className="text-xs text-muted-foreground">Across all policies</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CIS Benchmarks</CardTitle>
            <FileCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Industry standards</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Custom Policies</CardTitle>
            <FileCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">Organization-specific</p>
          </CardContent>
        </Card>
      </div>

      {/* Policies Grid */}
      <div>
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search policies..." className="pl-8" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {policies.map((policy) => (
            <Card key={policy.id} className="hover:bg-accent/50 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">
                      <Link href={`/policies/${policy.id}`} className="hover:underline">
                        {policy.name}
                      </Link>
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{policy.type}</Badge>
                      <Badge variant="secondary">{policy.version}</Badge>
                    </div>
                  </div>
                </div>
                <CardDescription className="line-clamp-2">{policy.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{policy.controls} Controls</p>
                    <p className="text-xs text-muted-foreground">Last updated {policy.lastUpdated}</p>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/policies/${policy.id}`}>View Details</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
