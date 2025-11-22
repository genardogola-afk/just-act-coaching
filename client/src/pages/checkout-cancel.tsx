import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function CheckoutCancel() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <XCircle className="w-20 h-20 text-destructive" />
        </div>
        <h1 className="text-4xl font-bold">Payment Canceled</h1>
        <p className="text-lg text-muted-foreground">
          Your payment was canceled. No charges have been made. Feel free to try again when you're ready.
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
