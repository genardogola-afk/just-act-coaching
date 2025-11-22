import IntroSection from '../IntroSection';
import coachImage from '@assets/generated_images/acting_coach_professional_headshot.png';

export default function IntroSectionExample() {
  return (
    <IntroSection
      name="Jordan Martinez"
      bio="With over 15 years of experience in theatre, film, and television, I've dedicated my career to helping aspiring actors unlock their full potential. My approach combines classical technique with contemporary methods to create authentic, compelling performances that resonate with audiences and casting directors alike."
      imageSrc={coachImage}
    />
  );
}
