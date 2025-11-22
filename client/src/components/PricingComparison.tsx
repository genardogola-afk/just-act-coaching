import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface Price {
  id: string;
  unit_amount: number;
  currency: string;
  recurring: any;
  metadata: Record<string, string>;
}

interface Product {
  id: string;
  name: string;
  description: string;
  metadata: Record<string, string>;
  prices: Price[];
}

export default function PricingComparison() {
  const { toast } = useToast();
  const [selectedPriceId, setSelectedPriceId] = useState<string>("");
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [customerEmail, setCustomerEmail] = useState("");

  const { data: productsData, isLoading } = useQuery<{ data: Product[] }>({
    queryKey: ['/api/products-with-prices'],
  });

  const checkoutMutation = useMutation({
    mutationFn: async (data: { priceId: string; customerEmail: string }) => {
      const response = await apiRequest('POST', '/api/checkout', data);
      return await response.json();
    },
    onSuccess: (data) => {
      if (data.url) {
        window.location.href = data.url;
      }
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create checkout session. Please try again.",
        variant: "destructive",
      });
    },
  });

  const personalCoaching = productsData?.data?.find(p => p.name === "Personal Coaching");

  const handleSubscribe = (priceId: string) => {
    setSelectedPriceId(priceId);
    setShowEmailDialog(true);
  };

  const handleCheckout = () => {
    if (!customerEmail || !selectedPriceId) return;
    checkoutMutation.mutate({ priceId: selectedPriceId, customerEmail });
  };

  if (isLoading) {
    return (
      <section className="py-20 px-4" data-testid="section-pricing">
        <div className="mx-auto max-w-6xl text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
        </div>
      </section>
    );
  }

  if (!personalCoaching || personalCoaching.prices.length === 0) {
    return null;
  }

  const sortedPrices = [...personalCoaching.prices].sort((a, b) => a.unit_amount - b.unit_amount);
  
  const plans = sortedPrices.map((price, index) => {
    const isAnnual = price.recurring?.interval === 'year';
    return {
      priceId: price.id,
      name: price.metadata?.displayName || (isAnnual ? 'Annual Plan' : '6-Month Plan'),
      price: price.unit_amount / 100,
      period: isAnnual ? '12 months' : '6 months',
      popular: isAnnual,
      savings: price.metadata?.savings,
      features: JSON.parse(personalCoaching.metadata?.features || '[]'),
    };
  });

  return (
    <section className="py-20 px-4" data-testid="section-pricing">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl font-bold lg:text-5xl" data-testid="text-pricing-heading">
            Personal Coaching Plans
          </h2>
          <p className="text-lg text-muted-foreground">
            Invest in your craft with flexible subscription options
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {plans.map((plan) => (
            <Card 
              key={plan.name} 
              className={`flex flex-col ${plan.popular ? 'border-primary' : ''}`}
              data-testid={`card-pricing-${plan.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <CardHeader className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-semibold" data-testid={`text-plan-name-${plan.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {plan.name}
                  </h3>
                  {plan.popular && (
                    <Badge variant="default" data-testid="badge-popular">
                      Best Value
                    </Badge>
                  )}
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold" data-testid={`text-plan-price-${plan.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      ${plan.price}
                    </span>
                    <span className="text-muted-foreground">/ {plan.period}</span>
                  </div>
                  {plan.savings && (
                    <p className="text-sm text-primary font-medium mt-1">{plan.savings}</p>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              
              <CardFooter>
                <Button 
                  onClick={() => handleSubscribe(plan.name)}
                  className="w-full" 
                  variant={plan.popular ? "default" : "outline"}
                  data-testid={`button-subscribe-${plan.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  Subscribe Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
