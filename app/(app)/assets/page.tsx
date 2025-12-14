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
import { Plus, Filter, Download, Monitor, ServerIcon, Search } from "lucide-react"
import Link from "next/link"
import { StatusBadge } from "@/components/status-badge"

const assets = [
  {
    id: "1",
    hostname: "prod-web-01.company.com",
    os: "Linux",
    osIcon: "🐧",
    environment: "Production",
    connector: "SSH",
    lastScanned: "2 hours ago",
    complianceScore: 92,
    exceptions: 2,
    status: "pass" as const,
  },
  {
    id: "2",
    hostname: "prod-db-master.company.com",
    os: "Linux",
    osIcon: "🐧",
    environment: "Production",
    connector: "SSH",
    lastScanned: "2 hours ago",
    complianceScore: 88,
    exceptions: 1,
    status: "fail" as const,
  },
  {
    id: "3",
    hostname: "dc01.company.com",
    os: "Windows",
    osIcon: "🪟",
    environment: "Production",
    connector: "WinRM",
    lastScanned: "3 hours ago",
    complianceScore: 95,
    exceptions: 0,
    status: "pass" as const,
  },
  {
    id: "4",
    hostname: "qa-app-server-01.company.com",
    os: "Linux",
    osIcon: "🐧",
    environment: "QA",
    connector: "SSH",
    lastScanned: "5 hours ago",
    complianceScore: 78,
    exceptions: 3,
    status: "fail" as const,
  },
  {
    id: "5",
    hostname: "dev-test-machine.company.com",
    os: "Windows",
    osIcon: "🪟",
    environment: "Development",
    connector: "WinRM",
    lastScanned: "1 day ago",
    complianceScore: 65,
    exceptions: 5,
    status: "fail" as const,
  },
]

export default function AssetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Asset Inventory</h1>
          <p className="text-muted-foreground">Manage and monitor your infrastructure assets</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Asset
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
            <ServerIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,284</div>
            <p className="text-xs text-muted-foreground">Across all environments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Production</CardTitle>
            <Monitor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">456</div>
            <p className="text-xs text-muted-foreground">Critical infrastructure</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliant</CardTitle>
            <div className="h-4 w-4 rounded-full bg-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,123</div>
            <p className="text-xs text-muted-foreground">87.5% compliance rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Non-Compliant</CardTitle>
            <div className="h-4 w-4 rounded-full bg-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">161</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Assets Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Assets</CardTitle>
              <CardDescription>View and manage all infrastructure assets</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search assets..." className="pl-8" />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px]">
                <DropdownMenuLabel>Filter by OS</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>Linux</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked>Windows</DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Environment</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>Production</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked>QA</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked>Development</DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Asset</TableHead>
                  <TableHead>OS</TableHead>
                  <TableHead>Environment</TableHead>
                  <TableHead>Connector</TableHead>
                  <TableHead>Last Scanned</TableHead>
                  <TableHead>Compliance</TableHead>
                  <TableHead>Exceptions</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {assets.map((asset) => (
                  <TableRow key={asset.id}>
                    <TableCell className="font-medium">
                      <Link href={`/assets/${asset.id}`} className="hover:underline">
                        {asset.hostname}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span>{asset.osIcon}</span>
                        <span>{asset.os}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{asset.environment}</Badge>
                    </TableCell>
                    <TableCell>{asset.connector}</TableCell>
                    <TableCell className="text-muted-foreground">{asset.lastScanned}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-semibold">{asset.complianceScore}%</div>
                        <div className="h-1.5 w-16 rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full ${
                              asset.complianceScore >= 90
                                ? "bg-green-500"
                                : asset.complianceScore >= 70
                                  ? "bg-amber-500"
                                  : "bg-red-500"
                            }`}
                            style={{ width: `${asset.complianceScore}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {asset.exceptions > 0 ? (
                        <Badge variant="secondary">{asset.exceptions}</Badge>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={asset.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/assets/${asset.id}`}>View</Link>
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
