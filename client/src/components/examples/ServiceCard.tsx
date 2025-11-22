import ServiceCard from '../ServiceCard';
import { Video } from 'lucide-react';

export default function ServiceCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ServiceCard
        icon={Video}
        title="Scene Work"
        description="A premium service where you work on a scene with professional setup and receive an edited HD copy for your showreel."
        price="100"
        priceLabel="per session"
        onBook={() => console.log('Scene Work booking triggered')}
        isPremium={true}
      />
    </div>
  );
}
