import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Users, DollarSign, TrendingUp, Calendar, CheckCircle } from "lucide-react";

interface PlanDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  plan?: any;
}

const PlanDetailsModal = ({ open, onOpenChange, plan }: PlanDetailsModalProps) => {
  if (!plan) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <DialogTitle className="text-2xl">{plan.name} Plan</DialogTitle>
            {plan.popular && (
              <Badge className="bg-gradient-primary text-primary-foreground">
                Most Popular
              </Badge>
            )}
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Pricing Section */}
          <Card className="card-dashboard">
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">
                  ${plan.price}
                  <span className="text-lg font-normal text-muted-foreground">
                    /{plan.billingPeriod}
                  </span>
                </div>
                <p className="text-muted-foreground">{plan.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Features Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Features & Benefits</h3>
            <div className="grid gap-2">
              {plan.features.map((feature: string, index: number) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Analytics Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Performance Analytics</h3>
            <div className="grid grid-cols-3 gap-4">
              <Card className="card-metric">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold">{plan.subscribers}</div>
                  <div className="text-sm text-muted-foreground">Subscribers</div>
                </CardContent>
              </Card>
              
              <Card className="card-metric">
                <CardContent className="p-4 text-center">
                  <DollarSign className="w-8 h-8 text-accent mx-auto mb-2" />
                  <div className="text-2xl font-bold">${plan.revenue.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Monthly Revenue</div>
                </CardContent>
              </Card>
              
              <Card className="card-metric">
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 text-success mx-auto mb-2" />
                  <div className="text-2xl font-bold text-success">+{plan.growth}%</div>
                  <div className="text-sm text-muted-foreground">Growth Rate</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Additional Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Plan Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Billing Cycle</div>
                  <div className="text-sm text-muted-foreground">
                    {plan.billingPeriod === 'month' ? 'Monthly' : 
                     plan.billingPeriod === 'year' ? 'Yearly' : 
                     plan.billingPeriod}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <DollarSign className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">Revenue per User</div>
                  <div className="text-sm text-muted-foreground">
                    ${Math.round(plan.revenue / plan.subscribers).toLocaleString()}/month
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4 border-t">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
            <Button className="bg-gradient-primary">
              Manage Plan
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PlanDetailsModal;