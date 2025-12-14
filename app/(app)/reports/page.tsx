import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileBarChart, Download, Calendar, TrendingUp } from "lucide-react"

const reports = [
  {
    title: "Executive Compliance Summary",
    description: "High-level compliance overview for leadership and stakeholders",
    icon: TrendingUp,
    formats: ["PDF", "PowerPoint"],
  },
  {
    title: "Asset-Wise Compliance Report",
    description: "Detailed compliance status for each asset in your infrastructure",
    icon: FileBarChart,
    formats: ["PDF", "Excel"],
  },
  {
    title: "Exception Management Report",
    description: "Summary of all active, pending, and expired exceptions",
    icon: Calendar,
    formats: ["PDF", "Excel"],
  },
  {
    title: "Control Failure Analysis",
    description: "Breakdown of failing controls by severity and remediation status",
    icon: FileBarChart,
    formats: ["PDF", "Excel"],
  },
  {
    title: "Scan History Report",
    description: "Historical compliance trends and scan execution summary",
    icon: TrendingUp,
    formats: ["PDF", "Excel"],
  },
  {
    title: "Audit Trail Report",
    description: "Complete audit log for compliance and security reviews",
    icon: FileBarChart,
    formats: ["PDF", "CSV"],
  },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports & Analytics</h1>
        <p className="text-muted-foreground">Generate compliance reports and export data</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reports Generated</CardTitle>
            <FileBarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">248</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Most Popular</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Exec Summary</div>
            <p className="text-xs text-muted-foreground">64 downloads</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Report</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2h ago</div>
            <p className="text-xs text-muted-foreground">Asset-wise report</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled Reports</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Auto-generated</p>
          </CardContent>
        </Card>
      </div>

      {/* Available Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Available Reports</CardTitle>
          <CardDescription>Generate and download compliance reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {reports.map((report, index) => (
              <Card key={index} className="hover:bg-accent/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <report.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3 className="font-semibold">{report.title}</h3>
                      <p className="text-sm text-muted-foreground">{report.description}</p>
                      <div className="flex items-center gap-2">
                        {report.formats.map((format) => (
                          <Button key={format} variant="outline" size="sm">
                            <Download className="mr-2 h-3 w-3" />
                            {format}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
          <CardDescription>Recently generated reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                name: "Executive Compliance Summary - January 2025",
                date: "2 hours ago",
                user: "Admin User",
                size: "2.4 MB",
              },
              {
                name: "Asset-Wise Compliance Report - Q4 2024",
                date: "1 day ago",
                user: "Admin User",
                size: "8.7 MB",
              },
              {
                name: "Exception Management Report - December 2024",
                date: "3 days ago",
                user: "John Doe",
                size: "1.2 MB",
              },
            ].map((report, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border p-4 hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileBarChart className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{report.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {report.date} · Generated by {report.user} · {report.size}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
