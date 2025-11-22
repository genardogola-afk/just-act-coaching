import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  price: string;
  priceLabel: string;
  onBook: () => void;
  isPremium?: boolean;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  price,
  priceLabel,
  onBook,
  isPremium = false,
}: ServiceCardProps) {
  return (
    <Card 
      className={`flex flex-col hover-elevate transition-all duration-300 ${isPremium ? 'border-primary' : ''}`}
      data-testid={`card-service-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardHeader className="space-y-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <h3 className="font-serif text-2xl font-semibold lg:text-3xl" data-testid={`text-service-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </h3>
      </CardHeader>
      
      <CardContent className="flex-1 space-y-4">
        <p className="text-base text-muted-foreground" data-testid={`text-service-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </p>
        <div>
          <div className="text-3xl font-bold text-foreground" data-testid={`text-service-price-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            ${price}
          </div>
          <div className="text-sm text-muted-foreground">{priceLabel}</div>
        </div>
      </CardContent>
      
      <CardFooter>
        <Button 
          onClick={onBook} 
          className="w-full" 
          variant={isPremium ? "default" : "outline"}
          data-testid={`button-book-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Book Now
        </Button>
      </CardFooter>
    </Card>
  );
}
