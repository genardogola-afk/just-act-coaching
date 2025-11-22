import { GraduationCap, Users, Mic, Video } from "lucide-react";
import ServiceCard from "./ServiceCard";

export default function ServicesShowcase() {
  const handleBook = (serviceName: string) => {
    console.log(`${serviceName} booking triggered`);
  };

  const services = [
    {
      icon: GraduationCap,
      title: "Personal Coaching",
      description: "One-on-one personalized coaching sessions tailored to your specific needs and goals. Develop your craft with dedicated attention and feedback.",
      price: "100",
      priceLabel: "per 6 months",
      onBook: () => handleBook("Personal Coaching"),
    },
    {
      icon: Users,
      title: "Group Coaching",
      description: "Monthly group classes where you learn alongside fellow actors. Build community while developing your skills in a collaborative environment.",
      price: "35",
      priceLabel: "per student/month",
      onBook: () => handleBook("Group Coaching"),
    },
    {
      icon: Mic,
      title: "Audition Prep",
      description: "Specialized sessions focused on preparing you for upcoming auditions. Master your material and present with confidence.",
      price: "35",
      priceLabel: "per session",
      onBook: () => handleBook("Audition Prep"),
    },
    {
      icon: Video,
      title: "Scene Work",
      description: "Premium service with professional setup. Work on scenes and receive an edited HD copy of your performance for your showreel.",
      price: "100",
      priceLabel: "per session",
      onBook: () => handleBook("Scene Work"),
      isPremium: true,
    },
  ];

  return (
    <section className="py-20 px-4 bg-card" data-testid="section-services">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl font-bold lg:text-5xl" data-testid="text-services-heading">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the coaching path that fits your journey
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
