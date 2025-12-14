import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle, AlertCircle, Clock, Server, TrendingUp, ChevronRight } from "lucide-react"
import { ComplianceChart } from "@/components/dashboard/compliance-chart"
import { AssetDistribution } from "@/components/dashboard/asset-distribution"
import { SeverityBreakdown } from "@/components/dashboard/severity-breakdown"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Compliance Dashboard</h1>
          <p className="text-muted-foreground">Real-time security posture and compliance overview</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            <Clock className="mr-1 h-3 w-3" />
            Last updated: 2 minutes ago
          </Badge>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Compliance</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-500">87.5%</div>
            <p className="text-xs text-muted-foreground">+2.3% from last scan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1,284</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">842 Linux</span> · <span className="text-blue-500">442 Windows</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Exceptions</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-500">23</div>
            <p className="text-xs text-muted-foreground">8 expiring within 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Failures</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-500">147</div>
            <p className="text-xs text-muted-foreground">Require immediate attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Compliance Trend</CardTitle>
            <CardDescription>Your compliance score over the last 30 days</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ComplianceChart />
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Asset Distribution</CardTitle>
            <CardDescription>By operating system and environment</CardDescription>
          </CardHeader>
          <CardContent>
            <AssetDistribution />
          </CardContent>
        </Card>
      </div>

      {/* Control Status & Actions Required */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Control Status</CardTitle>
            <CardDescription>Pass/Fail breakdown by severity</CardDescription>
          </CardHeader>
          <CardContent>
            <SeverityBreakdown />
          </CardContent>
        </Card>

        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Actions Required</CardTitle>
            <CardDescription>High-priority items needing immediate attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  title: "SSH Root Login Enabled",
                  assets: 23,
                  severity: "high" as const,
                  control: "CIS-5.2.10",
                },
                {
                  title: "Firewall Not Active",
                  assets: 15,
                  severity: "high" as const,
                  control: "CIS-3.5.1.1",
                },
                {
                  title: "Password Complexity Requirements",
                  assets: 42,
                  severity: "medium" as const,
                  control: "CIS-5.3.1",
                },
                {
                  title: "Audit Log Configuration",
                  assets: 8,
                  severity: "medium" as const,
                  control: "CIS-4.1.2",
                },
                {
                  title: "Exception Expiring Soon",
                  assets: 8,
                  severity: "low" as const,
                  control: "EXC-2024-127",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-3 hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        item.severity === "high"
                          ? "bg-red-500"
                          : item.severity === "medium"
                            ? "bg-amber-500"
                            : "bg-yellow-500"
                      }`}
                    />
                    <div>
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.control} · {item.assets} assets affected
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    View
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Scans */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Scans</CardTitle>
          <CardDescription>Latest compliance scan activity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                name: "Production Linux Servers - CIS Benchmark",
                time: "2 hours ago",
                status: "completed" as const,
                score: 89.2,
                assets: 156,
              },
              {
                name: "Windows Domain Controllers - Security Baseline",
                time: "5 hours ago",
                status: "completed" as const,
                score: 92.5,
                assets: 12,
              },
              {
                name: "QA Environment - Full Audit",
                time: "8 hours ago",
                status: "completed" as const,
                score: 78.3,
                assets: 84,
              },
              {
                name: "Database Servers - Compliance Check",
                time: "12 hours ago",
                status: "completed" as const,
                score: 85.7,
                assets: 28,
              },
            ].map((scan, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border p-4 hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{scan.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {scan.time} · {scan.assets} assets scanned
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-500">{scan.score}%</p>
                    <p className="text-xs text-muted-foreground">Compliance</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
