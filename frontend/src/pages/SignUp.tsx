import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/components/ui/use-toast";
import { CheckCircle, HelpCircle, ArrowLeft, ArrowRight, Building, User, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

// Form schemas for each step
const accountSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters").regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    "Password must contain at least one uppercase letter, one lowercase letter, and one number"
  ),
  confirmPassword: z.string(),
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const companySchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  industry: z.string().min(1, "Please select an industry"),
  companySize: z.string().min(1, "Please select company size"),
  website: z.string().url("Please enter a valid website URL").optional().or(z.literal("")),
});

const businessSchema = z.object({
  businessAddress: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  country: z.string().optional(),
  taxId: z.string().optional(),
  vatNumber: z.string().optional(),
});

type AccountFormData = z.infer<typeof accountSchema>;
type CompanyFormData = z.infer<typeof companySchema>;
type BusinessFormData = z.infer<typeof businessSchema>;

const SignUp = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const { toast } = useToast();

  const accountForm = useForm<AccountFormData>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
    },
  });

  const companyForm = useForm<CompanyFormData>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      companyName: "",
      industry: "",
      companySize: "",
      website: "",
    },
  });

  const businessForm = useForm<BusinessFormData>({
    resolver: zodResolver(businessSchema),
    defaultValues: {
      businessAddress: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
      taxId: "",
      vatNumber: "",
    },
  });

  const steps = [
    {
      number: 1,
      title: "Account Details",
      description: "Create your personal account",
      icon: User,
    },
    {
      number: 2,
      title: "Company Information",
      description: "Tell us about your company",
      icon: Building,
    },
    {
      number: 3,
      title: "Business Details",
      description: "Optional business information",
      icon: MapPin,
    },
  ];

  const progress = (currentStep / steps.length) * 100;

  const onAccountSubmit = async (data: AccountFormData) => {
    console.log("Account data:", data);
    setCompletedSteps([...completedSteps, 1]);
    setCurrentStep(2);
    toast({
      title: "Account details saved!",
      description: "Let's continue with your company information.",
    });
  };

  const onCompanySubmit = (data: CompanyFormData) => {
    console.log("Company data:", data);
    setCompletedSteps([...completedSteps, 2]);
    setCurrentStep(3);
    toast({
      title: "Company information saved!",
      description: "Just one more step to complete your setup.",
    });
  };

  const onBusinessSubmit = async (data: BusinessFormData) => {
    console.log("Business data:", data);
    setCompletedSteps([...completedSteps, 3]);
    toast({
      title: "Welcome to BillFlow! 🎉",
      description: "Your account has been created successfully.",
    });
    // Here you would typically redirect to the dashboard
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepCompleted = (stepNumber: number) => completedSteps.includes(stepNumber);

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gradient-dashboard flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {/* Header with Logo and Progress */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mr-3">
                <Building className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">BillFlow</h1>
            </div>
            
            <div className="mb-8">
              {/* Modern Card-based Progress Indicator */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {steps.map((step, index) => (
                  <div key={step.number} className={`
                    relative p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer
                    ${currentStep === step.number
                      ? 'border-primary bg-primary/5 shadow-lg shadow-primary/20 scale-105'
                      : isStepCompleted(step.number)
                      ? 'border-success bg-success/5 shadow-md'
                      : 'border-border bg-muted/20 hover:bg-muted/40'
                    }
                  `}>
                    {/* Step Number Badge */}
                    <div className={`
                      absolute -top-3 -left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300
                      ${currentStep === step.number
                        ? 'border-primary bg-primary text-primary-foreground shadow-lg'
                        : isStepCompleted(step.number)
                        ? 'border-success bg-success text-success-foreground'
                        : 'border-muted-foreground bg-background text-muted-foreground'
                      }
                    `}>
                      {isStepCompleted(step.number) ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <span>{step.number}</span>
                      )}
                    </div>

                    {/* Step Content */}
                    <div className="flex items-start space-x-3 pt-2">
                      <div className={`
                        p-2 rounded-lg transition-all duration-300
                        ${currentStep === step.number
                          ? 'bg-primary/10 text-primary'
                          : isStepCompleted(step.number)
                          ? 'bg-success/10 text-success'
                          : 'bg-muted text-muted-foreground'
                        }
                      `}>
                        <step.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className={`
                          font-semibold text-sm mb-1 transition-colors duration-300
                          ${currentStep === step.number
                            ? 'text-primary'
                            : isStepCompleted(step.number)
                            ? 'text-success'
                            : 'text-muted-foreground'
                          }
                        `}>
                          {step.title}
                        </h3>
                        <p className={`
                          text-xs leading-tight transition-colors duration-300
                          ${currentStep === step.number
                            ? 'text-foreground'
                            : 'text-muted-foreground'
                          }
                        `}>
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Active indicator */}
                    {currentStep === step.number && (
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 -z-10 animate-pulse" />
                    )}

                    {/* Connection line for larger screens */}
                    {index < steps.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-6 w-12 h-0.5 bg-gradient-to-r from-border to-transparent" />
                    )}
                  </div>
                ))}
              </div>

              {/* Animated Progress Bar */}
              <div className="relative">
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between mt-2">
                  {steps.map((step, index) => (
                    <span key={step.number} className={`
                      text-xs font-medium transition-colors duration-300
                      ${index + 1 <= currentStep ? 'text-primary' : 'text-muted-foreground'}
                    `}>
                      {Math.round(((index + 1) / steps.length) * 100)}%
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-xl font-semibold text-foreground mb-1">
                {steps[currentStep - 1].title}
              </h2>
              <p className="text-muted-foreground">
                {steps[currentStep - 1].description}
              </p>
            </div>
          </div>

          {/* Form Content */}
          <Card className="shadow-lg border-0 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-8">
              {/* Step 1: Account Details */}
              {currentStep === 1 && (
                <form onSubmit={accountForm.handleSubmit(onAccountSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <HelpCircle className="w-4 h-4 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Your legal first name as it appears on official documents</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                      <Input
                        id="firstName"
                        {...accountForm.register("firstName")}
                        placeholder="John"
                        className="h-12"
                      />
                      {accountForm.formState.errors.firstName && (
                        <p className="text-sm text-destructive">{accountForm.formState.errors.firstName.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        {...accountForm.register("lastName")}
                        placeholder="Doe"
                        className="h-12"
                      />
                      {accountForm.formState.errors.lastName && (
                        <p className="text-sm text-destructive">{accountForm.formState.errors.lastName.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="w-4 h-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>We'll use this email for account notifications and login</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="email"
                      type="email"
                      {...accountForm.register("email")}
                      placeholder="john.doe@company.com"
                      className="h-12"
                    />
                    {accountForm.formState.errors.email && (
                      <p className="text-sm text-destructive">{accountForm.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="password">Password</Label>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="w-4 h-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Must be at least 8 characters with uppercase, lowercase, and number</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      {...accountForm.register("password")}
                      placeholder="••••••••"
                      className="h-12"
                    />
                    {accountForm.formState.errors.password && (
                      <p className="text-sm text-destructive">{accountForm.formState.errors.password.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      {...accountForm.register("confirmPassword")}
                      placeholder="••••••••"
                      className="h-12"
                    />
                    {accountForm.formState.errors.confirmPassword && (
                      <p className="text-sm text-destructive">{accountForm.formState.errors.confirmPassword.message}</p>
                    )}
                  </div>

                  <Button type="submit" className="w-full h-12 text-base">
                    Continue <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              )}

              {/* Step 2: Company Information */}
              {currentStep === 2 && (
                <form onSubmit={companyForm.handleSubmit(onCompanySubmit)} className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="companyName">Company Name</Label>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle className="w-4 h-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Your official company or business name</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="companyName"
                      {...companyForm.register("companyName")}
                      placeholder="Acme Corporation"
                      className="h-12"
                    />
                    {companyForm.formState.errors.companyName && (
                      <p className="text-sm text-destructive">{companyForm.formState.errors.companyName.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="industry">Industry</Label>
                      <select
                        id="industry"
                        {...companyForm.register("industry")}
                        className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      >
                        <option value="">Select industry</option>
                        <option value="technology">Technology</option>
                        <option value="healthcare">Healthcare</option>
                        <option value="finance">Finance</option>
                        <option value="retail">Retail</option>
                        <option value="manufacturing">Manufacturing</option>
                        <option value="education">Education</option>
                        <option value="consulting">Consulting</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companySize">Company Size</Label>
                      <select
                        id="companySize"
                        {...companyForm.register("companySize")}
                        className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      >
                        <option value="">Select size</option>
                        <option value="1-10">1-10 employees</option>
                        <option value="11-50">11-50 employees</option>
                        <option value="51-200">51-200 employees</option>
                        <option value="201-500">201-500 employees</option>
                        <option value="500+">500+ employees</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="website">Website (Optional)</Label>
                    <Input
                      id="website"
                      type="url"
                      {...companyForm.register("website")}
                      placeholder="https://www.company.com"
                      className="h-12"
                    />
                    {companyForm.formState.errors.website && (
                      <p className="text-sm text-destructive">{companyForm.formState.errors.website.message}</p>
                    )}
                  </div>

                  <div className="flex gap-4">
                    <Button type="button" variant="outline" onClick={handleBack} className="flex-1 h-12">
                      <ArrowLeft className="w-4 h-4 mr-2" /> Back
                    </Button>
                    <Button type="submit" className="flex-1 h-12">
                      Continue <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </form>
              )}

              {/* Step 3: Business Details */}
              {currentStep === 3 && (
                <form onSubmit={businessForm.handleSubmit(onBusinessSubmit)} className="space-y-6">
                  <div className="bg-muted/50 rounded-lg p-4 mb-6">
                    <p className="text-sm text-muted-foreground">
                      <strong>Optional:</strong> These details help us provide better invoicing and tax features.
                      You can skip this step and add them later in your account settings.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="businessAddress">Business Address</Label>
                    <Input
                      id="businessAddress"
                      {...businessForm.register("businessAddress")}
                      placeholder="123 Business St"
                      className="h-12"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        {...businessForm.register("city")}
                        placeholder="New York"
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="state">State/Province</Label>
                      <Input
                        id="state"
                        {...businessForm.register("state")}
                        placeholder="NY"
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="zipCode">ZIP/Postal Code</Label>
                      <Input
                        id="zipCode"
                        {...businessForm.register("zipCode")}
                        placeholder="10001"
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <select
                      id="country"
                      {...businessForm.register("country")}
                      className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                    >
                      <option value="">Select country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Label htmlFor="taxId">Tax ID/EIN</Label>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <HelpCircle className="w-4 h-4 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Your business tax identification number</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                      <Input
                        id="taxId"
                        {...businessForm.register("taxId")}
                        placeholder="12-3456789"
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Label htmlFor="vatNumber">VAT Number</Label>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <HelpCircle className="w-4 h-4 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Required for EU businesses</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                      <Input
                        id="vatNumber"
                        {...businessForm.register("vatNumber")}
                        placeholder="GB123456789"
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button type="button" variant="outline" onClick={handleBack} className="flex-1 h-12">
                      <ArrowLeft className="w-4 h-4 mr-2" /> Back
                    </Button>
                    <Button type="submit" className="flex-1 h-12 bg-gradient-primary">
                      Create Account
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:underline font-medium">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default SignUp;