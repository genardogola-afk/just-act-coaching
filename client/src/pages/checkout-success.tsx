import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function CheckoutSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <CheckCircle className="w-20 h-20 text-primary" />
        </div>
        <h1 className="text-4xl font-bold">Payment Successful!</h1>
        <p className="text-lg text-muted-foreground">
          Thank you for booking your coaching session. You'll receive a confirmation email shortly with next steps.
        </p>
        <Link href="/">
          <Button size="lg" className="w-full" data-testid="button-return-home">
            Return to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
