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
import { Plus, Filter, Search, AlertCircle, CheckCircle2, Clock, XCircle } from "lucide-react"
import Link from "next/link"
import { StatusBadge } from "@/components/status-badge"

const exceptions = [
  {
    id: "1",
    asset: "prod-web-01.company.com",
    control: "CIS-1.1.1",
    status: "approved" as const,
    approver: "John Doe",
    requestedBy: "Alice Smith",
    requestedDate: "Dec 20, 2024",
    expiryDate: "Jan 20, 2025",
    daysUntilExpiry: 6,
  },
  {
    id: "2",
    asset: "prod-db-master.company.com",
    control: "CIS-2.3.4",
    status: "approved" as const,
    approver: "Jane Smith",
    requestedBy: "Bob Johnson",
    requestedDate: "Dec 15, 2024",
    expiryDate: "Feb 15, 2025",
    daysUntilExpiry: 32,
  },
  {
    id: "3",
    asset: "qa-app-server-01.company.com",
    control: "CIS-5.2.10",
    status: "pending" as const,
    approver: "-",
    requestedBy: "Charlie Brown",
    requestedDate: "Jan 10, 2025",
    expiryDate: "-",
    daysUntilExpiry: null,
  },
  {
    id: "4",
    asset: "dev-test-machine.company.com",
    control: "CIS-3.5.1.1",
    status: "expired" as const,
    approver: "John Doe",
    requestedBy: "Diana Prince",
    requestedDate: "Nov 1, 2024",
    expiryDate: "Jan 1, 2025",
    daysUntilExpiry: -13,
  },
  {
    id: "5",
    asset: "prod-app-01.company.com",
    control: "CIS-4.1.2",
    status: "approved" as const,
    approver: "Jane Smith",
    requestedBy: "Eve Wilson",
    requestedDate: "Dec 5, 2024",
    expiryDate: "Mar 5, 2025",
    daysUntilExpiry: 50,
  },
]

export default function ExceptionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Exception Management</h1>
          <p className="text-muted-foreground">Track and manage compliance exceptions and waivers</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Request Exception
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Exceptions</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">23</div>
            <p className="text-xs text-muted-foreground">Currently approved</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-500">7</div>
            <p className="text-xs text-muted-foreground">Awaiting review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">8</div>
            <p className="text-xs text-muted-foreground">Within 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expired</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Require renewal</p>
          </CardContent>
        </Card>
      </div>

      {/* Exceptions Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Exceptions</CardTitle>
              <CardDescription>All compliance exceptions and waivers</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search exceptions..." className="pl-8" />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px]">
                <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>Approved</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked>Pending</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem checked>Expired</DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Expiry Window</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem>Expiring within 7 days</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Expiring within 30 days</DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Asset</TableHead>
                  <TableHead>Control</TableHead>
                  <TableHead>Requested By</TableHead>
                  <TableHead>Requested Date</TableHead>
                  <TableHead>Approver</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exceptions.map((exception) => (
                  <TableRow key={exception.id}>
                    <TableCell className="font-medium">
                      <Link href={`/assets/${exception.id}`} className="hover:underline">
                        {exception.asset}
                      </Link>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{exception.control}</TableCell>
                    <TableCell>{exception.requestedBy}</TableCell>
                    <TableCell className="text-muted-foreground">{exception.requestedDate}</TableCell>
                    <TableCell>{exception.approver}</TableCell>
                    <TableCell>
                      {exception.daysUntilExpiry !== null ? (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{exception.expiryDate}</span>
                          {exception.daysUntilExpiry > 0 && exception.daysUntilExpiry <= 30 && (
                            <Badge variant="outline" className="border-amber-500/20 bg-amber-500/10 text-amber-500">
                              {exception.daysUntilExpiry}d
                            </Badge>
                          )}
                          {exception.daysUntilExpiry < 0 && (
                            <Badge variant="outline" className="border-red-500/20 bg-red-500/10 text-red-500">
                              Expired
                            </Badge>
                          )}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={exception.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/exceptions/${exception.id}`}>View</Link>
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
