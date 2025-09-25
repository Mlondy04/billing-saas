import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface SubscriptionPlan {
  id: string;
  name: string;
  description?: string;
  price: number;
  billing_period: 'monthly' | 'yearly' | 'weekly';
  features: string[];
  is_active: boolean;
  created_by?: string;
  created_at: string;
  updated_at: string;
  subscribers?: number;
  revenue?: number;
  growth?: number;
}

export interface CreatePlanData {
  name: string;
  description?: string;
  price: number;
  billing_period: 'monthly' | 'yearly' | 'weekly';
  features: string[];
}

export const useSubscriptionPlans = () => {
  return useQuery({
    queryKey: ['subscription-plans'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('subscription_plans')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Add mock statistics for now - in a real app these would come from actual subscription data
      return data.map((plan: any) => ({
        ...plan,
        subscribers: Math.floor(Math.random() * 1000) + 10,
        revenue: plan.price * (Math.floor(Math.random() * 100) + 10),
        growth: Math.floor(Math.random() * 20) + 5,
      })) as SubscriptionPlan[];
    },
  });
};

export const useCreatePlan = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (planData: CreatePlanData) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('subscription_plans')
        .insert([{ ...planData, created_by: user.id }])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscription-plans'] });
      toast({
        title: "Plan created successfully",
        description: "The new subscription plan has been added.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error creating plan",
        description: error.message,
        variant: "destructive",
      });
    },
  });
};

export const useUpdatePlan = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...updateData }: Partial<SubscriptionPlan> & { id: string }) => {
      const { data, error } = await supabase
        .from('subscription_plans')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscription-plans'] });
      toast({
        title: "Plan updated successfully",
        description: "The subscription plan has been updated.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error updating plan",
        description: error.message,
        variant: "destructive",
      });
    },
  });
};