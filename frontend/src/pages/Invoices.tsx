import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search,
  Filter,
  Download,
  Eye,
  MoreHorizontal,
  Plus,
  Calendar
} from "lucide-react";
import CreateInvoiceModal from "@/components/modals/CreateInvoiceModal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Mock invoices data
const invoicesData = [
  {
    id: "INV-2024-001",
    customer: "Acme Corporation",
    email: "billing@acme.com",
    amount: 2400,
    status: "paid",
    date: "2024-01-15",
    dueDate: "2024-02-14",
    plan: "Pro"
  },
  {
    id: "INV-2024-002", 
    customer: "TechFlow Inc",
    email: "finance@techflow.com",
    amount: 1200,
    status: "pending",
    date: "2024-01-14",
    dueDate: "2024-02-13",
    plan: "Starter"
  },
  {
    id: "INV-2024-003",
    customer: "StartupXYZ",
    email: "admin@startupxyz.io",
    amount: 800,
    status: "paid",
    date: "2024-01-13", 
    dueDate: "2024-02-12",
    plan: "Starter"
  },
  {
    id: "INV-2024-004",
    customer: "Enterprise Solutions Ltd",
    email: "accounts@enterprise.com",
    amount: 5600,
    status: "failed",
    date: "2024-01-12",
    dueDate: "2024-02-11",
    plan: "Enterprise"
  },
  {
    id: "INV-2024-005",
    customer: "CloudCo",
    email: "billing@cloudco.net",
    amount: 1600,
    status: "paid",
    date: "2024-01-11",
    dueDate: "2024-02-10", 
    plan: "Pro"
  },
  {
    id: "INV-2024-006",
    customer: "Digital Dynamics",
    email: "finance@digitaldyn.com",
    amount: 3200,
    status: "pending",
    date: "2024-01-10",
    dueDate: "2024-02-09",
    plan: "Enterprise"
  }
];

const Invoices = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [createInvoiceOpen, setCreateInvoiceOpen] = useState(false);

  const filters = [
    { key: "all", label: "All Invoices", count: invoicesData.length },
    { key: "paid", label: "Paid", count: invoicesData.filter(inv => inv.status === "paid").length },
    { key: "pending", label: "Pending", count: invoicesData.filter(inv => inv.status === "pending").length },
    { key: "failed", label: "Failed", count: invoicesData.filter(inv => inv.status === "failed").length }
  ];

  const filteredInvoices = invoicesData.filter(invoice => {
    const matchesFilter = selectedFilter === "all" || invoice.status === selectedFilter;
    const matchesSearch = invoice.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-success/10 text-success border-success/20">Paid</Badge>;
      case 'pending':
        return <Badge className="bg-warning/10 text-warning border-warning/20">Pending</Badge>;
      case 'failed':
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Failed</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getPlanBadge = (plan: string) => {
    const colors = {
      Starter: "bg-muted text-muted-foreground",
      Pro: "bg-primary/10 text-primary border-primary/20",
      Enterprise: "bg-accent/10 text-accent border-accent/20"
    };
    return <Badge className={colors[plan as keyof typeof colors] || "bg-muted"}>{plan}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invoices</h1>
          <p className="text-muted-foreground mt-2">
            Manage and track all your customer invoices.
          </p>
        </div>
        <Button 
          className="bg-gradient-primary hover:shadow-lg"
          onClick={() => setCreateInvoiceOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Invoice
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <Button
            key={filter.key}
            variant={selectedFilter === filter.key ? "default" : "outline"}
            onClick={() => setSelectedFilter(filter.key)}
            className={selectedFilter === filter.key ? "bg-primary" : ""}
          >
            {filter.label}
            <span className="ml-2 px-2 py-1 bg-muted rounded-full text-xs">
              {filter.count}
            </span>
          </Button>
        ))}
      </div>

      {/* Search and Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search invoices..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Date Range
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Invoices Table */}
      <Card className="card-dashboard">
        <CardHeader>
          <CardTitle>Invoice List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map((invoice) => (
                <TableRow key={invoice.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{invoice.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{invoice.customer}</div>
                      <div className="text-sm text-muted-foreground">{invoice.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>{getPlanBadge(invoice.plan)}</TableCell>
                  <TableCell className="font-medium">${invoice.amount.toLocaleString()}</TableCell>
                  <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                  <TableCell>
                    {new Date(invoice.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {new Date(invoice.dueDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-metric">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold">
                ${invoicesData.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Total Revenue</div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-metric">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-success">
                ${invoicesData.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Paid</div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-metric">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">
                ${invoicesData.filter(inv => inv.status === 'pending').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Pending</div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-metric">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-destructive">
                ${invoicesData.filter(inv => inv.status === 'failed').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Failed</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Create Invoice Modal */}
      <CreateInvoiceModal 
        open={createInvoiceOpen} 
        onOpenChange={setCreateInvoiceOpen}
      />
    </div>
  );
};

export default Invoices;