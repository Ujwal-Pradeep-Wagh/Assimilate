import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, CheckCircle2, AlertCircle, User, Calendar } from "lucide-react"
import Link from "next/link"
import { StatusBadge } from "@/components/status-badge"

const timelineEvents = [
  {
    date: "Dec 20, 2024 10:30 AM",
    title: "Exception Requested",
    description: "Alice Smith requested an exception for CIS-1.1.1",
    icon: AlertCircle,
    color: "text-blue-500",
  },
  {
    date: "Dec 20, 2024 2:45 PM",
    title: "Under Review",
    description: "Assigned to John Doe for approval",
    icon: User,
    color: "text-amber-500",
  },
  {
    date: "Dec 21, 2024 9:15 AM",
    title: "Approved",
    description: "John Doe approved the exception request",
    icon: CheckCircle2,
    color: "text-green-500",
  },
  {
    date: "Jan 20, 2025",
    title: "Expiration Scheduled",
    description: "Exception will expire on this date",
    icon: Calendar,
    color: "text-muted-foreground",
  },
]

export default function ExceptionDetailPage({ params }: { params: { exceptionId: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/exceptions">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">Exception Details</h1>
          <p className="text-muted-foreground">EXC-2024-001 · prod-web-01.company.com</p>
        </div>
        <StatusBadge status="approved" />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Status</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">Approved</div>
            <p className="text-xs text-muted-foreground">By John Doe</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Days Until Expiry</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-500">6</div>
            <p className="text-xs text-muted-foreground">Jan 20, 2025</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Control</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">CIS-1.1.1</div>
            <p className="text-xs text-muted-foreground">Filesystem Configuration</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Exception Information</CardTitle>
          <CardDescription>Details about this compliance exception</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Exception ID</span>
                <span className="text-sm font-mono text-muted-foreground">EXC-2024-001</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Asset</span>
                <Link href="/assets/1" className="text-sm text-primary hover:underline">
                  prod-web-01.company.com
                </Link>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Control ID</span>
                <span className="text-sm font-mono text-muted-foreground">CIS-1.1.1</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Control Description</span>
                <span className="text-sm text-muted-foreground">Filesystem Mount Configuration</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Requested By</span>
                <span className="text-sm text-muted-foreground">Alice Smith</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Requested Date</span>
                <span className="text-sm text-muted-foreground">Dec 20, 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Approved By</span>
                <span className="text-sm text-muted-foreground">John Doe</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Expiry Date</span>
                <Badge variant="outline" className="border-amber-500/20 bg-amber-500/10 text-amber-500">
                  Jan 20, 2025 (6 days)
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Justification</CardTitle>
          <CardDescription>Reason for requesting this exception</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-muted-foreground">
            The production web server requires a specific filesystem configuration to support a legacy application that
            is scheduled for migration in Q1 2025. This configuration does not comply with CIS-1.1.1 but is necessary
            for business continuity until the migration is complete. The application vendor has confirmed this
            configuration is required for proper operation.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Risk Assessment</CardTitle>
          <CardDescription>Impact analysis and risk evaluation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold mb-2">Risk Impact</h4>
              <p className="text-sm text-muted-foreground">
                Low risk. The non-compliant filesystem configuration has minimal security impact and is isolated to a
                single production server. The server is monitored 24/7 and has additional security controls in place.
              </p>
            </div>
            <Separator />
            <div>
              <h4 className="text-sm font-semibold mb-2">Compensating Controls</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>Enhanced monitoring and alerting enabled</li>
                <li>Additional firewall rules configured</li>
                <li>Daily security scans scheduled</li>
                <li>Restricted network access to authorized personnel only</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Timeline</CardTitle>
          <CardDescription>Exception lifecycle and approval history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {timelineEvents.map((event, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-muted ${event.color}`}>
                    <event.icon className="h-5 w-5" />
                  </div>
                  {index < timelineEvents.length - 1 && <div className="h-full w-px bg-border mt-2" />}
                </div>
                <div className="flex-1 pb-6">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{event.title}</h4>
                    <span className="text-xs text-muted-foreground">{event.date}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Actions</CardTitle>
          <CardDescription>Available operations for this exception</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button>Renew Exception</Button>
            <Button variant="outline">Revoke Exception</Button>
            <Button variant="outline">View Related Evidence</Button>
            <Button variant="outline">Download Documentation</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
