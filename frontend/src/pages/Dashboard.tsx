import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  DollarSign, 
  Users, 
  TrendingDown, 
  Calendar,
  ArrowUp,
  ArrowDown,
  MoreVertical,
  FileText,
  Download
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import GenerateReportModal from "@/components/modals/GenerateReportModal";

// Mock data
const revenueData = [
  { name: 'Jan', revenue: 42000 },
  { name: 'Feb', revenue: 45000 },
  { name: 'Mar', revenue: 48000 },
  { name: 'Apr', revenue: 51000 },
  { name: 'May', revenue: 54000 },
  { name: 'Jun', revenue: 58000 },
];

const recentInvoices = [
  { id: 'INV-001', customer: 'Acme Corp', amount: 1200, status: 'paid', date: '2024-01-15' },
  { id: 'INV-002', customer: 'TechFlow Inc', amount: 2400, status: 'pending', date: '2024-01-14' },
  { id: 'INV-003', customer: 'StartupXYZ', amount: 800, status: 'paid', date: '2024-01-13' },
  { id: 'INV-004', customer: 'Enterprise Ltd', amount: 3200, status: 'failed', date: '2024-01-12' },
  { id: 'INV-005', customer: 'CloudCo', amount: 1600, status: 'paid', date: '2024-01-11' },
];

const Dashboard = () => {
  const [showReportModal, setShowReportModal] = useState(false);

  const kpiData = [
    {
      title: "Monthly Recurring Revenue",
      value: "$58,420",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-primary"
    },
    {
      title: "Active Customers",
      value: "1,234",
      change: "+8.2%",
      trend: "up", 
      icon: Users,
      color: "text-accent"
    },
    {
      title: "Churn Rate",
      value: "2.4%",
      change: "-0.8%",
      trend: "down",
      icon: TrendingDown,
      color: "text-destructive"
    },
    {
      title: "Upcoming Renewals",
      value: "89",
      change: "+15.3%",
      trend: "up",
      icon: Calendar,
      color: "text-success"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <span className="status-active">Paid</span>;
      case 'pending':
        return <span className="status-pending">Pending</span>;
      case 'failed':
        return <span className="status-failed">Failed</span>;
      default:
        return <span className="status-pending">Unknown</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Track your billing performance and key metrics.
          </p>
        </div>
        <Button 
          onClick={() => setShowReportModal(true)}
          className="bg-gradient-primary hover:shadow-lg hover:scale-105 transition-all duration-200 font-semibold"
        >
          <FileText className="w-4 h-4" />
          Generate Report
          <Download className="w-4 h-4" />
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <Card key={index} className="card-metric">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {kpi.title}
              </CardTitle>
              <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className="flex items-center text-sm mt-1">
                {kpi.trend === "up" ? (
                  <ArrowUp className="w-4 h-4 text-success mr-1" />
                ) : (
                  <ArrowDown className="w-4 h-4 text-success mr-1" />
                )}
                <span className="text-success font-medium">{kpi.change}</span>
                <span className="text-muted-foreground ml-1">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="card-dashboard">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Revenue Growth</CardTitle>
              <Button variant="ghost" size="sm">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false}
                    tickLine={false}
                    className="text-sm text-muted-foreground"
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    className="text-sm text-muted-foreground"
                    tickFormatter={(value) => `$${value / 1000}k`}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-background border border-border rounded-lg shadow-lg p-3">
                            <p className="font-medium">{`${label} 2024`}</p>
                            <p className="text-primary">
                              Revenue: <span className="font-semibold">${payload[0].value?.toLocaleString()}</span>
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 8, stroke: 'hsl(var(--primary))', strokeWidth: 2, fill: 'hsl(var(--background))' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Invoices */}
        <Card className="card-dashboard">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Invoices</CardTitle>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentInvoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors">
                  <div>
                    <div className="font-medium">{invoice.id}</div>
                    <div className="text-sm text-muted-foreground">{invoice.customer}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${invoice.amount.toLocaleString()}</div>
                    <div className="text-sm">{getStatusBadge(invoice.status)}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Generate Report Modal */}
      <GenerateReportModal 
        open={showReportModal} 
        onOpenChange={setShowReportModal} 
      />
    </div>
  );
};

export default Dashboard;