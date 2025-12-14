import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Server, CheckCircle2, XCircle, AlertTriangle, Play } from "lucide-react"
import Link from "next/link"
import { StatusBadge } from "@/components/status-badge"
import { SeverityPill } from "@/components/severity-pill"

export default function AssetDetailPage({ params }: { params: { assetId: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/assets">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">prod-web-01.company.com</h1>
          <p className="text-muted-foreground">Production Linux server</p>
        </div>
        <Button>
          <Play className="mr-2 h-4 w-4" />
          Run Scan
        </Button>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="scans">Scan History</TabsTrigger>
          <TabsTrigger value="evidence">Evidence</TabsTrigger>
          <TabsTrigger value="exceptions">Exceptions</TabsTrigger>
          <TabsTrigger value="metadata">Metadata</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Compliance Score</CardTitle>
                <Server className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-500">92%</div>
                <p className="text-xs text-muted-foreground">Above average</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Controls</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">89/97</div>
                <p className="text-xs text-muted-foreground">Passing controls</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Last Scanned</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">2h</div>
                <p className="text-xs text-muted-foreground">ago</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Asset Information</CardTitle>
              <CardDescription>Basic details and configuration</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Hostname</span>
                    <span className="text-sm text-muted-foreground">prod-web-01.company.com</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">IP Address</span>
                    <span className="text-sm text-muted-foreground">10.0.1.45</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Operating System</span>
                    <span className="text-sm text-muted-foreground">Ubuntu 22.04 LTS</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Connector Type</span>
                    <Badge variant="outline">SSH</Badge>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Environment</span>
                    <Badge variant="outline">Production</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Owner</span>
                    <span className="text-sm text-muted-foreground">Platform Team</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Domain</span>
                    <span className="text-sm text-muted-foreground">company.com</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Tags</span>
                    <div className="flex gap-1">
                      <Badge variant="secondary" className="text-xs">
                        web-server
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        nginx
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Assigned Policies</CardTitle>
              <CardDescription>Compliance policies applied to this asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { name: "CIS Ubuntu Linux 22.04 LTS Benchmark v1.0.0", controls: 97 },
                  { name: "Custom Security Baseline v2.1", controls: 45 },
                ].map((policy, index) => (
                  <div key={index} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="font-medium">{policy.name}</p>
                      <p className="text-sm text-muted-foreground">{policy.controls} controls</p>
                    </div>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scans" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scan History</CardTitle>
              <CardDescription>Historical compliance scans for this asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Scan Date</TableHead>
                      <TableHead>Policy</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Pass/Fail</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      {
                        date: "2 hours ago",
                        policy: "CIS Benchmark",
                        score: 92,
                        pass: 89,
                        fail: 8,
                        status: "completed" as const,
                      },
                      {
                        date: "1 day ago",
                        policy: "CIS Benchmark",
                        score: 91,
                        pass: 88,
                        fail: 9,
                        status: "completed" as const,
                      },
                      {
                        date: "3 days ago",
                        policy: "CIS Benchmark",
                        score: 89,
                        pass: 86,
                        fail: 11,
                        status: "completed" as const,
                      },
                    ].map((scan, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{scan.date}</TableCell>
                        <TableCell>{scan.policy}</TableCell>
                        <TableCell>
                          <span className="font-semibold text-green-500">{scan.score}%</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                            <span className="text-sm">{scan.pass}</span>
                            <XCircle className="h-4 w-4 text-red-500" />
                            <span className="text-sm">{scan.fail}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={scan.status} />
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            Details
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

        <TabsContent value="evidence" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Evidence Files</CardTitle>
              <CardDescription>Audit evidence collected from this asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Control ID</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      {
                        control: "CIS-5.2.10",
                        description: "SSH Root Login Configuration",
                        time: "2 hours ago",
                        severity: "high" as const,
                      },
                      {
                        control: "CIS-3.5.1.1",
                        description: "Firewall Status Check",
                        time: "2 hours ago",
                        severity: "high" as const,
                      },
                      {
                        control: "CIS-5.3.1",
                        description: "Password Requirements",
                        time: "2 hours ago",
                        severity: "medium" as const,
                      },
                    ].map((evidence, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-mono text-sm">{evidence.control}</TableCell>
                        <TableCell>{evidence.description}</TableCell>
                        <TableCell className="text-muted-foreground">{evidence.time}</TableCell>
                        <TableCell>
                          <SeverityPill severity={evidence.severity} />
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            View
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

        <TabsContent value="exceptions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Exceptions</CardTitle>
              <CardDescription>Approved compliance exceptions for this asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Control</TableHead>
                      <TableHead>Justification</TableHead>
                      <TableHead>Approver</TableHead>
                      <TableHead>Expires</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      {
                        control: "CIS-1.1.1",
                        justification: "Legacy application requirement",
                        approver: "John Doe",
                        expires: "30 days",
                        status: "approved" as const,
                      },
                      {
                        control: "CIS-2.3.4",
                        justification: "Business exception for Q4",
                        approver: "Jane Smith",
                        expires: "60 days",
                        status: "approved" as const,
                      },
                    ].map((exception, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-mono text-sm">{exception.control}</TableCell>
                        <TableCell>{exception.justification}</TableCell>
                        <TableCell>{exception.approver}</TableCell>
                        <TableCell className="text-muted-foreground">{exception.expires}</TableCell>
                        <TableCell>
                          <StatusBadge status={exception.status} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="metadata" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Technical Metadata</CardTitle>
              <CardDescription>Detailed technical information about this asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold">System Information</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Kernel Version</span>
                        <span>5.15.0-91-generic</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Architecture</span>
                        <span>x86_64</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">CPU Cores</span>
                        <span>8</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Memory</span>
                        <span>32 GB</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold">Network Configuration</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">MAC Address</span>
                        <span className="font-mono">00:0a:95:9d:68:16</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subnet</span>
                        <span>10.0.1.0/24</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Gateway</span>
                        <span>10.0.1.1</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">DNS Servers</span>
                        <span>10.0.0.1, 10.0.0.2</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
