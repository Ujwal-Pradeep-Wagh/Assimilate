import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Users, Key, SettingsIcon } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage system configuration and preferences</p>
      </div>

      <Tabs defaultValue="users" className="space-y-4">
        <TabsList>
          <TabsTrigger value="users">Users & RBAC</TabsTrigger>
          <TabsTrigger value="credentials">Credentials</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="retention">Retention</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Manage users and role-based access control</CardDescription>
                </div>
                <Button>
                  <Users className="mr-2 h-4 w-4" />
                  Add User
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { name: "Admin User", email: "admin@company.com", role: "Administrator", status: "Active" },
                      { name: "John Doe", email: "john@company.com", role: "Security Manager", status: "Active" },
                      { name: "Jane Smith", email: "jane@company.com", role: "Auditor", status: "Active" },
                    ].map((user, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{user.role}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{user.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            Edit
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

        <TabsContent value="credentials" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Credentials Vault</CardTitle>
                  <CardDescription>Securely stored credentials for asset access</CardDescription>
                </div>
                <Button>
                  <Key className="mr-2 h-4 w-4" />
                  Add Credential
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Usage</TableHead>
                      <TableHead>Last Used</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { name: "SSH Production Key", type: "SSH Key", usage: "842 assets", lastUsed: "2 hours ago" },
                      {
                        name: "WinRM Service Account",
                        type: "Username/Password",
                        usage: "442 assets",
                        lastUsed: "5 hours ago",
                      },
                      { name: "Database Admin", type: "Username/Password", usage: "28 assets", lastUsed: "1 day ago" },
                    ].map((cred, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{cred.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{cred.type}</Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{cred.usage}</TableCell>
                        <TableCell className="text-muted-foreground">{cred.lastUsed}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            Edit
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

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Configure alerts and notification preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Notifications</Label>
                <Input id="email" placeholder="admin@company.com" defaultValue="admin@company.com" />
              </div>
              <Separator />
              <div className="space-y-3">
                <h4 className="text-sm font-medium">Alert Preferences</h4>
                <div className="space-y-2">
                  {[
                    "Critical scan failures",
                    "Exception expiring soon",
                    "New compliance issues",
                    "Scan completion notifications",
                  ].map((pref, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg border p-3">
                      <span className="text-sm">{pref}</span>
                      <Badge variant="secondary">Enabled</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="retention" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Data Retention Policies</CardTitle>
              <CardDescription>Configure how long data is retained</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="scan-retention">Scan Results Retention (days)</Label>
                <Input id="scan-retention" type="number" defaultValue="90" />
                <p className="text-xs text-muted-foreground">How long to keep scan results before archiving</p>
              </div>
              <Separator />
              <div className="space-y-2">
                <Label htmlFor="evidence-retention">Evidence File Retention (days)</Label>
                <Input id="evidence-retention" type="number" defaultValue="365" />
                <p className="text-xs text-muted-foreground">How long to keep evidence files for audit purposes</p>
              </div>
              <Separator />
              <div className="space-y-2">
                <Label htmlFor="exception-retention">Expired Exception Retention (days)</Label>
                <Input id="exception-retention" type="number" defaultValue="180" />
                <p className="text-xs text-muted-foreground">
                  How long to keep expired exception records before deletion
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>External Integrations</CardTitle>
              <CardDescription>Connect with CMDB, cloud providers, and other systems</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: "ServiceNow CMDB", status: "Connected", lastSync: "2 hours ago" },
                  { name: "AWS Cloud Integration", status: "Connected", lastSync: "5 hours ago" },
                  { name: "Azure Cloud Integration", status: "Not Connected", lastSync: "-" },
                  { name: "Slack Notifications", status: "Connected", lastSync: "Active" },
                ].map((integration, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-lg border p-4 hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <SettingsIcon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{integration.name}</p>
                        <p className="text-sm text-muted-foreground">Last sync: {integration.lastSync}</p>
                      </div>
                    </div>
                    <Badge variant={integration.status === "Connected" ? "secondary" : "outline"}>
                      {integration.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
