import { Calendar, MessageSquare, Star } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: Calendar,
      title: "Choose Your Service",
      description: "Select the coaching option that best fits your goals and schedule.",
    },
    {
      icon: MessageSquare,
      title: "Book Your Session",
      description: "Schedule your first session at a time that works for you.",
    },
    {
      icon: Star,
      title: "Start Your Journey",
      description: "Begin transforming your performance with expert guidance.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-card" data-testid="section-how-it-works">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl font-bold lg:text-5xl" data-testid="text-how-it-works-heading">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Getting started is simple
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div 
                key={index} 
                className="flex flex-col items-center text-center space-y-4"
                data-testid={`step-${index + 1}`}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-semibold" data-testid={`text-step-title-${index + 1}`}>
                    {step.title}
                  </h3>
                  <p className="text-base text-muted-foreground" data-testid={`text-step-description-${index + 1}`}>
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
