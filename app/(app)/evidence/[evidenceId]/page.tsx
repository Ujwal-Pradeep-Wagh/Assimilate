import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download, Copy, Lock, Shield, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { SeverityPill } from "@/components/severity-pill"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function EvidenceDetailPage({ params }: { params: { evidenceId: string } }) {
  const evidenceContent = `# SSH Configuration Check - CIS-5.2.10
# Timestamp: 2025-01-14 10:25:42 UTC
# Asset: prod-web-01.company.com
# Control: Ensure SSH root login is disabled

## Command Executed
cat /etc/ssh/sshd_config | grep PermitRootLogin

## Output
PermitRootLogin yes
#PermitRootLogin prohibit-password

## Analysis
FAIL: Root login is currently enabled via SSH.
Expected: PermitRootLogin no
Actual: PermitRootLogin yes

## Remediation
Edit /etc/ssh/sshd_config and set:
PermitRootLogin no

Then restart SSH service:
systemctl restart sshd

## Impact
High severity: Allowing root login via SSH increases attack surface
and violates security best practices.`

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/evidence">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">Evidence Viewer</h1>
          <p className="text-muted-foreground">prod-web-01.company.com · CIS-5.2.10</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Download
        </Button>
      </div>

      <Alert className="border-amber-500/20 bg-amber-500/10">
        <Lock className="h-4 w-4 text-amber-500" />
        <AlertTitle className="text-amber-500">Sensitive Evidence</AlertTitle>
        <AlertDescription>
          This evidence file contains sensitive configuration data. Access is logged and monitored for compliance
          purposes.
        </AlertDescription>
      </Alert>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Control</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">CIS-5.2.10</div>
            <p className="text-xs text-muted-foreground">SSH Root Login Configuration</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Severity</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="py-2">
              <SeverityPill severity="high" />
            </div>
            <p className="text-xs text-muted-foreground">Immediate action required</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Collected</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2h ago</div>
            <p className="text-xs text-muted-foreground">Jan 14, 2025 10:25 AM</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Evidence Metadata</CardTitle>
          <CardDescription>File information and verification details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Asset</span>
                <Link href="/assets/1" className="text-sm text-primary hover:underline">
                  prod-web-01.company.com
                </Link>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Control ID</span>
                <span className="text-sm font-mono text-muted-foreground">CIS-5.2.10</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Scan ID</span>
                <Link href="/scans/1" className="text-sm text-primary hover:underline">
                  SCAN-2025-0114-001
                </Link>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Collected By</span>
                <span className="text-sm text-muted-foreground">System Scanner</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">File Size</span>
                <span className="text-sm text-muted-foreground">2.4 KB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Sensitive</span>
                <Badge variant="outline" className="border-amber-500/20 bg-amber-500/10 text-amber-500">
                  Yes
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Hash (SHA-256)</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono text-muted-foreground">a3f2b8c9d1e4...</span>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Verified</span>
                <Badge variant="outline" className="border-green-500/20 bg-green-500/10 text-green-500">
                  ✓ Verified
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Evidence Content</CardTitle>
              <CardDescription>Raw output from compliance control check</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Copy className="mr-2 h-3 w-3" />
              Copy
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg bg-black p-4">
            <pre className="font-mono text-xs text-green-400 whitespace-pre-wrap leading-relaxed">
              {evidenceContent}
            </pre>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Related Actions</CardTitle>
          <CardDescription>Available actions for this evidence</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button>Request Exception</Button>
            <Button variant="outline">View Remediation Guide</Button>
            <Button variant="outline">Download Evidence</Button>
            <Button variant="outline">View Related Controls</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
