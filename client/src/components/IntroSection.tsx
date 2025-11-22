import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface IntroSectionProps {
  name: string;
  bio: string;
  imageSrc: string;
}

export default function IntroSection({ name, bio, imageSrc }: IntroSectionProps) {
  return (
    <section className="py-20 px-4" data-testid="section-intro">
      <div className="mx-auto max-w-3xl text-center space-y-8">
        <Avatar className="h-48 w-48 mx-auto">
          <AvatarImage src={imageSrc} alt={name} />
          <AvatarFallback>{name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        
        <div className="space-y-4">
          <h2 className="font-serif text-4xl font-bold lg:text-5xl" data-testid="text-intro-heading">
            About Your Coach
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-intro-bio">
            {bio}
          </p>
        </div>
      </div>
    </section>
  );
}
