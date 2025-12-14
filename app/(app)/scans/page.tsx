import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Play, Clock, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { StatusBadge } from "@/components/status-badge"

const scans = [
  {
    id: "1",
    name: "Production Linux Servers - CIS Benchmark",
    type: "Scheduled",
    status: "completed" as const,
    assets: 156,
    startTime: "2 hours ago",
    score: 89.2,
    pass: 1245,
    fail: 148,
  },
  {
    id: "2",
    name: "Windows Domain Controllers - Security Baseline",
    type: "Scheduled",
    status: "completed" as const,
    assets: 12,
    startTime: "5 hours ago",
    score: 92.5,
    pass: 445,
    fail: 36,
  },
  {
    id: "3",
    name: "QA Environment - Full Audit",
    type: "One-time",
    status: "completed" as const,
    assets: 84,
    startTime: "8 hours ago",
    score: 78.3,
    pass: 892,
    fail: 247,
  },
  {
    id: "4",
    name: "Database Servers - Compliance Check",
    type: "Scheduled",
    status: "running" as const,
    assets: 28,
    startTime: "Running",
    score: null,
    pass: null,
    fail: null,
  },
  {
    id: "5",
    name: "Development Environment - Security Scan",
    type: "One-time",
    status: "pending" as const,
    assets: 45,
    startTime: "Scheduled for tomorrow",
    score: null,
    pass: null,
    fail: null,
  },
]

export default function ScansPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Compliance Scans</h1>
          <p className="text-muted-foreground">Manage and monitor compliance scanning activities</p>
        </div>
        <Button asChild>
          <Link href="/scans/create">
            <Plus className="mr-2 h-4 w-4" />
            Create Scan
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Scans</CardTitle>
            <Play className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Running</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-500">3</div>
            <p className="text-xs text-muted-foreground">Active scans</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">+8 from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Next 24 hours</p>
          </CardContent>
        </Card>
      </div>

      {/* Scans Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Scans</CardTitle>
          <CardDescription>View and manage compliance scan executions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Scan Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assets</TableHead>
                  <TableHead>Start Time</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Results</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scans.map((scan) => (
                  <TableRow key={scan.id}>
                    <TableCell className="font-medium">
                      <Link href={`/scans/${scan.id}`} className="hover:underline">
                        {scan.name}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{scan.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={scan.status} />
                    </TableCell>
                    <TableCell>{scan.assets}</TableCell>
                    <TableCell className="text-muted-foreground">{scan.startTime}</TableCell>
                    <TableCell>
                      {scan.score !== null ? (
                        <span className="font-semibold text-green-500">{scan.score}%</span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {scan.pass !== null && scan.fail !== null ? (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-green-500">{scan.pass}</span>
                          <span className="text-muted-foreground">/</span>
                          <span className="text-red-500">{scan.fail}</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/scans/${scan.id}`}>View</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
