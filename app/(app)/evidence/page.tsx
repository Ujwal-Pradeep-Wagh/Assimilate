import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Filter, Download, Search, FileText, Lock } from "lucide-react"
import Link from "next/link"
import { SeverityPill } from "@/components/severity-pill"

const evidenceFiles = [
  {
    id: "1",
    asset: "prod-web-01.company.com",
    controlId: "CIS-5.2.10",
    description: "SSH Root Login Configuration",
    severity: "high" as const,
    timestamp: "2 hours ago",
    sensitive: true,
    hash: "a3f2b8c9d1e4...",
  },
  {
    id: "2",
    asset: "prod-db-master.company.com",
    controlId: "CIS-3.5.1.1",
    description: "Firewall Status Check",
    severity: "high" as const,
    timestamp: "2 hours ago",
    sensitive: false,
    hash: "b8e4d2c1f9a3...",
  },
  {
    id: "3",
    asset: "dc01.company.com",
    controlId: "CIS-5.3.1",
    description: "Password Requirements Configuration",
    severity: "medium" as const,
    timestamp: "3 hours ago",
    sensitive: true,
    hash: "c9f1e3d4a2b8...",
  },
  {
    id: "4",
    asset: "qa-app-server-01.company.com",
    controlId: "CIS-4.1.2",
    description: "Audit Log Storage Configuration",
    severity: "medium" as const,
    timestamp: "5 hours ago",
    sensitive: false,
    hash: "d4a2b8c9f1e3...",
  },
  {
    id: "5",
    asset: "prod-web-02.company.com",
    controlId: "CIS-1.1.1",
    description: "Filesystem Mount Configuration",
    severity: "low" as const,
    timestamp: "5 hours ago",
    sensitive: false,
    hash: "e3d4a2b8c9f1...",
  },
]

export default function EvidencePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Evidence Management</h1>
          <p className="text-muted-foreground">Audit trails and compliance evidence collection</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export All
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Evidence</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,847</div>
            <p className="text-xs text-muted-foreground">Collected files</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sensitive Files</CardTitle>
            <Lock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,458</div>
            <p className="text-xs text-muted-foreground">Restricted access</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">384</div>
            <p className="text-xs text-muted-foreground">New evidence files</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24.8 GB</div>
            <p className="text-xs text-muted-foreground">Of 100 GB limit</p>
          </CardContent>
        </Card>
      </div>

      {/* Evidence Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Evidence Files</CardTitle>
              <CardDescription>Compliance audit evidence and artifacts</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search evidence files..." className="pl-8" />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px]">
                <DropdownMenuLabel>Filter by Severity</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>High</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked>Medium</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked>Low</DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Sensitive Data</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem>Show Sensitive Only</DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Asset</TableHead>
                  <TableHead>Control ID</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Sensitive</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {evidenceFiles.map((evidence) => (
                  <TableRow key={evidence.id}>
                    <TableCell className="font-medium">
                      <Link href={`/assets/${evidence.id}`} className="hover:underline">
                        {evidence.asset}
                      </Link>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{evidence.controlId}</TableCell>
                    <TableCell className="max-w-md">{evidence.description}</TableCell>
                    <TableCell>
                      <SeverityPill severity={evidence.severity} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">{evidence.timestamp}</TableCell>
                    <TableCell>
                      {evidence.sensitive ? (
                        <Badge variant="outline" className="border-amber-500/20 bg-amber-500/10 text-amber-500">
                          <Lock className="mr-1 h-3 w-3" />
                          Sensitive
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">No</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/evidence/${evidence.id}`}>View</Link>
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
