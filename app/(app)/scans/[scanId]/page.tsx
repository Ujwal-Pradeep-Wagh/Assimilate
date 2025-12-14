import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, CheckCircle2, XCircle, AlertCircle } from "lucide-react"
import Link from "next/link"
import { StatusBadge } from "@/components/status-badge"
import { SeverityPill } from "@/components/severity-pill"

export default function ScanDetailPage({ params }: { params: { scanId: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/scans">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">Production Linux Servers - CIS Benchmark</h1>
          <p className="text-muted-foreground">Completed 2 hours ago · 156 assets scanned</p>
        </div>
        <StatusBadge status="completed" />
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliance Score</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-500">89.2%</div>
            <p className="text-xs text-muted-foreground">+1.5% from last scan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Passing Controls</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1,245</div>
            <p className="text-xs text-muted-foreground">Out of 1,393 total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Failing Controls</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-500">148</div>
            <p className="text-xs text-muted-foreground">Require remediation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Issues</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-500">23</div>
            <p className="text-xs text-muted-foreground">High severity failures</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="summary" className="space-y-4">
        <TabsList>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="controls">Controls</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
          <TabsTrigger value="assets">Assets</TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scan Information</CardTitle>
              <CardDescription>Details about this compliance scan execution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Scan Type</span>
                    <Badge variant="outline">Scheduled</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Policy Pack</span>
                    <span className="text-sm text-muted-foreground">CIS Ubuntu Linux 22.04 LTS v1.0.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Total Controls</span>
                    <span className="text-sm text-muted-foreground">97</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Started At</span>
                    <span className="text-sm text-muted-foreground">Jan 14, 2025 10:23 AM</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Assets Scanned</span>
                    <span className="text-sm text-muted-foreground">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Duration</span>
                    <span className="text-sm text-muted-foreground">8 minutes 42 seconds</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Completed At</span>
                    <span className="text-sm text-muted-foreground">Jan 14, 2025 10:32 AM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Executor</span>
                    <span className="text-sm text-muted-foreground">System (Scheduled)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Severity Breakdown</CardTitle>
              <CardDescription>Failures grouped by severity level</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <div>
                      <p className="font-medium">High Severity</p>
                      <p className="text-sm text-muted-foreground">Immediate action required</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-red-500">23</p>
                    <p className="text-xs text-muted-foreground">failures</p>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-amber-500" />
                    <div>
                      <p className="font-medium">Medium Severity</p>
                      <p className="text-sm text-muted-foreground">Should be addressed soon</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-amber-500">86</p>
                    <p className="text-xs text-muted-foreground">failures</p>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                    <div>
                      <p className="font-medium">Low Severity</p>
                      <p className="text-sm text-muted-foreground">Minor issues to review</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-yellow-500">39</p>
                    <p className="text-xs text-muted-foreground">failures</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="controls" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Control Results</CardTitle>
              <CardDescription>Detailed results for each compliance control</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Control ID</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Result</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Affected</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      {
                        id: "CIS-5.2.10",
                        description: "Ensure SSH root login is disabled",
                        result: "fail" as const,
                        severity: "high" as const,
                        affected: 23,
                      },
                      {
                        id: "CIS-3.5.1.1",
                        description: "Ensure firewall is active and running",
                        result: "fail" as const,
                        severity: "high" as const,
                        affected: 15,
                      },
                      {
                        id: "CIS-5.3.1",
                        description: "Ensure password requirements are configured",
                        result: "fail" as const,
                        severity: "medium" as const,
                        affected: 42,
                      },
                      {
                        id: "CIS-4.1.2",
                        description: "Ensure audit log storage is properly configured",
                        result: "pass" as const,
                        severity: "medium" as const,
                        affected: 0,
                      },
                      {
                        id: "CIS-1.1.1",
                        description: "Ensure filesystem mounting is properly configured",
                        result: "pass" as const,
                        severity: "low" as const,
                        affected: 0,
                      },
                    ].map((control, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-mono text-sm">{control.id}</TableCell>
                        <TableCell className="max-w-md">{control.description}</TableCell>
                        <TableCell>
                          <StatusBadge status={control.result} />
                        </TableCell>
                        <TableCell>
                          <SeverityPill severity={control.severity} />
                        </TableCell>
                        <TableCell>
                          {control.affected > 0 ? (
                            <span className="font-medium text-red-500">{control.affected} assets</span>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            View Evidence
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Execution Logs</CardTitle>
              <CardDescription>Real-time scan execution logs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg bg-black p-4 font-mono text-xs text-green-400">
                <div>[2025-01-14 10:23:15] Scan initialized: Production Linux Servers - CIS Benchmark</div>
                <div>[2025-01-14 10:23:16] Loading policy: CIS Ubuntu Linux 22.04 LTS Benchmark v1.0.0</div>
                <div>[2025-01-14 10:23:17] Discovered 156 assets matching criteria</div>
                <div>[2025-01-14 10:23:18] Establishing connections...</div>
                <div>[2025-01-14 10:23:42] Connected to 156/156 assets successfully</div>
                <div>[2025-01-14 10:24:05] Executing control CIS-1.1.1...</div>
                <div>[2025-01-14 10:24:12] Executing control CIS-1.1.2...</div>
                <div>[2025-01-14 10:24:18] Executing control CIS-1.1.3...</div>
                <div>[2025-01-14 10:28:35] Control execution complete</div>
                <div>[2025-01-14 10:28:36] Collecting evidence files...</div>
                <div>[2025-01-14 10:31:24] Evidence collection complete</div>
                <div>[2025-01-14 10:31:25] Calculating compliance scores...</div>
                <div>[2025-01-14 10:31:58] Scan complete: 89.2% compliance</div>
                <div>[2025-01-14 10:31:58] Results: 1245 passed, 148 failed</div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scanned Assets</CardTitle>
              <CardDescription>Per-asset compliance results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Asset</TableHead>
                      <TableHead>Environment</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Pass/Fail</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      {
                        hostname: "prod-web-01.company.com",
                        environment: "Production",
                        score: 92,
                        pass: 89,
                        fail: 8,
                        status: "completed" as const,
                      },
                      {
                        hostname: "prod-web-02.company.com",
                        environment: "Production",
                        score: 88,
                        pass: 85,
                        fail: 12,
                        status: "completed" as const,
                      },
                      {
                        hostname: "prod-app-01.company.com",
                        environment: "Production",
                        score: 94,
                        pass: 91,
                        fail: 6,
                        status: "completed" as const,
                      },
                    ].map((asset, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          <Link href={`/assets/${index + 1}`} className="hover:underline">
                            {asset.hostname}
                          </Link>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{asset.environment}</Badge>
                        </TableCell>
                        <TableCell>
                          <span className="font-semibold text-green-500">{asset.score}%</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-sm">
                            <span className="text-green-500">{asset.pass}</span>
                            <span className="text-muted-foreground">/</span>
                            <span className="text-red-500">{asset.fail}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={asset.status} />
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" asChild>
                            <Link href={`/assets/${index + 1}`}>View</Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
