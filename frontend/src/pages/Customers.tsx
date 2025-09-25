import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Search,
  Filter,
  Download,
  Eye,
  Mail,
  Plus,
  MoreVertical
} from "lucide-react";
import AddCustomerModal from "@/components/modals/AddCustomerModal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Mock customers data
const customersData = [
  {
    id: 1,
    name: "John Smith",
    email: "john.smith@acme.com",
    company: "Acme Corporation",
    plan: "Pro",
    status: "active",
    joinDate: "2023-06-15",
    lastPayment: "2024-01-15",
    totalSpent: 4800,
    invoiceCount: 8
  },
  {
    id: 2,
    name: "Sarah Johnson", 
    email: "sarah@techflow.com",
    company: "TechFlow Inc",
    plan: "Starter",
    status: "active",
    joinDate: "2023-08-22",
    lastPayment: "2024-01-10",
    totalSpent: 2400,
    invoiceCount: 4
  },
  {
    id: 3,
    name: "Michael Chen",
    email: "mike@startupxyz.io", 
    company: "StartupXYZ",
    plan: "Starter",
    status: "active",
    joinDate: "2023-11-05",
    lastPayment: "2024-01-08",
    totalSpent: 1600,
    invoiceCount: 3
  },
  {
    id: 4,
    name: "Emily Rodriguez",
    email: "e.rodriguez@enterprise.com",
    company: "Enterprise Solutions Ltd",
    plan: "Enterprise", 
    status: "churned",
    joinDate: "2023-03-12",
    lastPayment: "2023-12-15",
    totalSpent: 8400,
    invoiceCount: 12
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david@cloudco.net",
    company: "CloudCo",
    plan: "Pro",
    status: "active",
    joinDate: "2023-09-18",
    lastPayment: "2024-01-12",
    totalSpent: 3200,
    invoiceCount: 6
  },
  {
    id: 6,
    name: "Lisa Anderson",
    email: "lisa@digitaldyn.com",
    company: "Digital Dynamics",
    plan: "Enterprise",
    status: "trial",
    joinDate: "2024-01-05",
    lastPayment: null,
    totalSpent: 0,
    invoiceCount: 0
  }
];

const Customers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [addCustomerOpen, setAddCustomerOpen] = useState(false);

  const statusFilters = [
    { key: "all", label: "All Customers", count: customersData.length },
    { key: "active", label: "Active", count: customersData.filter(c => c.status === "active").length },
    { key: "trial", label: "Trial", count: customersData.filter(c => c.status === "trial").length },
    { key: "churned", label: "Churned", count: customersData.filter(c => c.status === "churned").length }
  ];

  const filteredCustomers = customersData.filter(customer => {
    const matchesStatus = statusFilter === "all" || customer.status === statusFilter;
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.company.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-success/10 text-success border-success/20">Active</Badge>;
      case 'trial':
        return <Badge className="bg-warning/10 text-warning border-warning/20">Trial</Badge>;
      case 'churned':
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Churned</Badge>;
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

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
          <p className="text-muted-foreground mt-2">
            Manage your customer base and subscription status.
          </p>
        </div>
        <Button 
          className="bg-gradient-primary hover:shadow-lg"
          onClick={() => setAddCustomerOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Customer
        </Button>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {statusFilters.map((filter) => (
          <Button
            key={filter.key}
            variant={statusFilter === filter.key ? "default" : "outline"}
            onClick={() => setStatusFilter(filter.key)}
            className={statusFilter === filter.key ? "bg-primary" : ""}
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
            placeholder="Search customers..."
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
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Customers Table */}
      <Card className="card-dashboard">
        <CardHeader>
          <CardTitle>Customer List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead>Last Payment</TableHead>
                <TableHead>Total Spent</TableHead>
                <TableHead>Invoices</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer.id} className="hover:bg-muted/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {getInitials(customer.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{customer.name}</div>
                        <div className="text-sm text-muted-foreground">{customer.company}</div>
                        <div className="text-xs text-muted-foreground">{customer.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getPlanBadge(customer.plan)}</TableCell>
                  <TableCell>{getStatusBadge(customer.status)}</TableCell>
                  <TableCell>
                    {new Date(customer.joinDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {customer.lastPayment 
                      ? new Date(customer.lastPayment).toLocaleDateString()
                      : <span className="text-muted-foreground">No payments</span>
                    }
                  </TableCell>
                  <TableCell className="font-medium">
                    ${customer.totalSpent.toLocaleString()}
                  </TableCell>
                  <TableCell>{customer.invoiceCount}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Mail className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-metric">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{customersData.length}</div>
              <div className="text-sm text-muted-foreground">Total Customers</div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-metric">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-success">
                {customersData.filter(c => c.status === 'active').length}
              </div>
              <div className="text-sm text-muted-foreground">Active</div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-metric">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold">
                ${customersData.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Total Revenue</div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-metric">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold">
                ${Math.round(customersData.reduce((sum, c) => sum + c.totalSpent, 0) / customersData.length).toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Avg. Revenue</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Customer Modal */}
      <AddCustomerModal 
        open={addCustomerOpen} 
        onOpenChange={setAddCustomerOpen}
      />
    </div>
  );
};

export default Customers;