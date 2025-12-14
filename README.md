# SCM Platform - Security Configuration Management

**Version 1.0.0** | Enterprise Compliance & Security Management Platform

A comprehensive, audit-friendly platform for managing infrastructure compliance, running security scans, reviewing evidence, and handling exceptions.

---

## Overview

The SCM Platform is a role-based compliance solution that enables security teams, compliance officers, and auditors to:

- 📊 **Monitor** real-time compliance posture across infrastructure
- 🖥️ **Manage** asset inventory with detailed tracking
- 🔍 **Execute** automated compliance scans against industry standards
- 📁 **Review** collected evidence with hash verification
- 🛡️ **Handle** exception workflows with approval processes
- 📄 **Generate** compliance reports for audits
- ⚙️ **Configure** policies, credentials, and system settings

---

## Features

### 🎯 Main Dashboard
- Overall compliance score with trending
- KPI cards (assets, exceptions, failures)
- Interactive compliance charts
- Asset distribution by OS
- Severity-based control breakdown
- Action-required list with high-priority items
- Recent scan activity

### 💻 Asset Management
- Comprehensive asset inventory
- Filter by OS, environment, compliance status
- Detailed asset views with tabs:
  - Overview with metadata
  - Scan history
  - Evidence files
  - Active exceptions
  - Custom metadata
- Bulk import capability
- Tag-based organization

### 🔍 Compliance Scanning
- Multi-step scan wizard
- Asset selection with filters
- Policy pack assignment (CIS, custom)
- Credential management
- Scan scheduling (one-time, recurring)
- Live execution monitoring
- Control-level pass/fail results
- Evidence linking
- Severity classification

### 📁 Evidence Management
- Centralized evidence repository
- Raw output viewer (terminal-style)
- Hash verification for integrity
- Sensitivity flagging
- Metadata tracking (timestamp, asset, control)
- Download capability
- Quick exception request

### 🛡️ Exception Management
- Exception request workflow
- Justification documentation
- Risk impact assessment
- Compensating controls
- Approval timeline
- Expiry date tracking
- Immutable audit trail
- Status filtering (pending, approved, expired)

### 📋 Policy Management
- Policy pack library
- Control definitions with descriptions
- Severity levels
- Remediation guidance
- Custom policy support

### 📊 Reports
- Compliance summary reports
- Asset-wise reports
- Exception reports
- Export to PDF/CSV
- Historical report access

### ⚙️ Settings
- User management with RBAC
- Credentials vault
- Notification preferences
- Data retention policies
- External integrations

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Components:** shadcn/ui
- **Charts:** Recharts
- **Icons:** Lucide React
- **Analytics:** Vercel Analytics

---

## Project Structure

\`\`\`
scm-platform/
├── app/
│   ├── (app)/              # Protected application routes
│   │   ├── dashboard/      # Main dashboard
│   │   ├── assets/         # Asset management
│   │   ├── scans/          # Scan management
│   │   ├── evidence/       # Evidence viewer
│   │   ├── exceptions/     # Exception workflow
│   │   ├── policies/       # Policy management
│   │   ├── reports/        # Report generation
│   │   └── settings/       # System settings
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── dashboard/          # Dashboard components
│   ├── app-sidebar.tsx     # Navigation sidebar
│   ├── status-badge.tsx    # Status indicators
│   └── severity-pill.tsx   # Severity indicators
├── lib/
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
\`\`\`

---

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

\`\`\`bash
# Clone the repository
git clone <repository-url>
cd scm-platform

# Install dependencies
npm install

# Run development server
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

\`\`\`bash
# Create optimized production build
npm run build

# Start production server
npm start
\`\`\`

---

## Design Philosophy

### Audit-Friendly
- Clean, minimal interface
- Clear information hierarchy
- Professional aesthetics
- Dark mode for extended monitoring sessions

### Enterprise-Ready
- Role-based access patterns
- Immutable audit trails
- Comprehensive logging
- Security-first approach

### User-Centric
- Intuitive navigation
- Context-aware breadcrumbs
- Quick actions from any view
- Progressive disclosure of complexity

---

## Color System

**Severity Indicators:**
- 🔴 High: Red - Immediate action required
- 🟠 Medium: Amber - Address soon
- 🟡 Low: Yellow - Monitor

**Status Indicators:**
- ✅ Pass/Completed: Green
- ❌ Fail: Red
- ⏳ Pending: Amber
- ⏸️ Not Scanned: Gray

---

## Pages Overview

| Route | Description |
|-------|-------------|
| `/dashboard` | Compliance overview with KPIs and charts |
| `/assets` | Asset inventory list |
| `/assets/[id]` | Detailed asset view with tabs |
| `/scans` | Scan execution history |
| `/scans/create` | Multi-step scan wizard |
| `/scans/[id]` | Scan results and logs |
| `/evidence` | Evidence file repository |
| `/evidence/[id]` | Evidence viewer with metadata |
| `/exceptions` | Exception management list |
| `/exceptions/[id]` | Exception detail with timeline |
| `/policies` | Policy pack management |
| `/reports` | Report generation and history |
| `/settings` | System configuration |

---

## Data Model (Mock)

### Asset
\`\`\`typescript
{
  id: string
  name: string
  hostname: string
  os: "Linux" | "Windows"
  environment: "Production" | "QA" | "Development"
  lastScanned: Date
  complianceScore: number
  exceptionsCount: number
  tags: string[]
}
\`\`\`

### Scan
\`\`\`typescript
{
  id: string
  name: string
  type: "one-time" | "scheduled"
  status: "running" | "completed" | "failed"
  targetAssetCount: number
  startTime: Date
  complianceScore: number
  controls: Control[]
}
\`\`\`

### Evidence
\`\`\`typescript
{
  id: string
  assetId: string
  controlId: string
  severity: "high" | "medium" | "low"
  timestamp: Date
  sensitive: boolean
  output: string
  hash: string
}
\`\`\`

### Exception
\`\`\`typescript
{
  id: string
  assetId: string
  controlId: string
  status: "pending" | "approved" | "expired"
  justification: string
  riskImpact: string
  compensatingControls: string
  approver: string
  expiryDate: Date
  timeline: TimelineEvent[]
}
\`\`\`

---

## Roadmap

See [VERSION.md](VERSION.md) for detailed version history and planned features.

**Current:** v1.0.0 - Frontend Foundation  
**Next:** v1.1.0 - Backend Integration & Authentication  
**Future:** v1.2.0 - Advanced Features & Analytics  

---

## Contributing

This is a production-grade platform. Follow these guidelines:

1. Maintain TypeScript strict mode
2. Use existing component patterns
3. Follow the established design system
4. Ensure responsive mobile-first design
5. Add loading states for async operations
6. Include proper error handling

---

## License

Proprietary - Enterprise Security Platform

---

## Support

For questions or issues, contact your system administrator.

---

**Built with ❤️ using v0.app**  
*Professional-grade compliance management for modern enterprises*
