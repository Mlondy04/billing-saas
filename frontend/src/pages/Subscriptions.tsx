import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Plus,
  Edit,
  MoreVertical,
  Users,
  DollarSign,
  TrendingUp
} from "lucide-react";
import AddPlanModal from "@/components/modals/AddPlanModal";
import PlanDetailsModal from "@/components/modals/PlanDetailsModal";

// Mock subscription plans data
const subscriptionPlans = [
  {
    id: 1,
    name: "Starter",
    description: "Perfect for small businesses getting started",
    price: 29,
    billingPeriod: "month",
    features: [
      "Up to 100 customers",
      "Basic invoicing",
      "Email support",
      "Core integrations"
    ],
    subscribers: 456,
    revenue: 13224,
    growth: 12.5,
    popular: false
  },
  {
    id: 2,
    name: "Pro", 
    description: "Advanced features for growing companies",
    price: 79,
    billingPeriod: "month",
    features: [
      "Up to 1,000 customers",
      "Advanced billing automation",
      "Priority support",
      "All integrations",
      "Custom reports"
    ],
    subscribers: 234,
    revenue: 18486,
    growth: 18.7,
    popular: true
  },
  {
    id: 3,
    name: "Enterprise",
    description: "Complete solution for large organizations",
    price: 199,
    billingPeriod: "month", 
    features: [
      "Unlimited customers",
      "White-label solution",
      "Dedicated support",
      "Custom integrations",
      "Advanced analytics",
      "SSO & compliance"
    ],
    subscribers: 89,
    revenue: 17711,
    growth: 25.3,
    popular: false
  }
];

const Subscriptions = () => {
  const [addPlanOpen, setAddPlanOpen] = useState(false);
  const [editPlanOpen, setEditPlanOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const handleEditPlan = (plan: any) => {
    setSelectedPlan(plan);
    setEditPlanOpen(true);
  };

  const handleViewDetails = (plan: any) => {
    setSelectedPlan(plan);
    setDetailsOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Subscription Plans</h1>
          <p className="text-muted-foreground mt-2">
            Manage your pricing tiers and subscription offerings.
          </p>
        </div>
        <Button 
          className="bg-gradient-primary hover:shadow-lg"
          onClick={() => setAddPlanOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Plan
        </Button>
      </div>

      {/* Subscription Plans Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {subscriptionPlans.map((plan) => (
          <Card key={plan.id} className={`card-dashboard relative ${plan.popular ? 'ring-2 ring-primary shadow-lg' : ''}`}>
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-primary text-primary-foreground px-3 py-1">
                  Most Popular
                </Badge>
              </div>
            )}
            
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-muted-foreground text-sm">{plan.description}</p>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Pricing */}
              <div className="text-center py-4">
                <div className="text-3xl font-bold">
                  ${plan.price}
                  <span className="text-base font-normal text-muted-foreground">
                    /{plan.billingPeriod}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Features included:</h4>
                <ul className="space-y-1">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start">
                      <span className="w-1 h-1 bg-primary rounded-full mt-2 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Users className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-lg font-semibold">{plan.subscribers}</div>
                  <div className="text-xs text-muted-foreground">Subscribers</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-lg font-semibold">${plan.revenue.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">MRR</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <TrendingUp className="w-4 h-4 text-success" />
                  </div>
                  <div className="text-lg font-semibold text-success">+{plan.growth}%</div>
                  <div className="text-xs text-muted-foreground">Growth</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => handleEditPlan(plan)}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Plan
                </Button>
                <Button 
                  variant={plan.popular ? "default" : "outline"} 
                  className={plan.popular ? "flex-1 bg-gradient-primary" : "flex-1"}
                  onClick={() => handleViewDetails(plan)}
                >
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <Card className="card-metric">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Subscribers</p>
                <p className="text-2xl font-bold">779</p>
              </div>
              <Users className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-metric">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total MRR</p>
                <p className="text-2xl font-bold">$49,421</p>
              </div>
              <DollarSign className="w-8 h-8 text-accent" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-metric">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Growth Rate</p>
                <p className="text-2xl font-bold text-success">+18.8%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <AddPlanModal 
        open={addPlanOpen} 
        onOpenChange={setAddPlanOpen}
      />
      
      <AddPlanModal 
        open={editPlanOpen} 
        onOpenChange={setEditPlanOpen}
        editPlan={selectedPlan}
      />
      
      <PlanDetailsModal 
        open={detailsOpen} 
        onOpenChange={setDetailsOpen}
        plan={selectedPlan}
      />
    </div>
  );
};

export default Subscriptions;