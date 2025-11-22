import Testimonials from '../Testimonials';
import student1 from '@assets/generated_images/student_testimonial_headshot_1.png';
import student2 from '@assets/generated_images/student_testimonial_headshot_2.png';
import student3 from '@assets/generated_images/student_testimonial_headshot_3.png';
import student4 from '@assets/generated_images/student_testimonial_headshot_4.png';

export default function TestimonialsExample() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Broadway Performer",
      quote: "The personal coaching transformed my audition technique. I went from constant rejections to booking three major roles in six months!",
      imageSrc: student1,
    },
    {
      name: "Marcus Williams",
      role: "Film Actor",
      quote: "The scene work sessions gave me professional footage that completely elevated my showreel. Casting directors actually started reaching out to me.",
      imageSrc: student2,
    },
    {
      name: "Emily Rodriguez",
      role: "Theater Student",
      quote: "Group coaching helped me build confidence and technique while connecting with other passionate actors. Best investment in my career.",
      imageSrc: student3,
    },
    {
      name: "David Park",
      role: "Voice Over Artist",
      quote: "The audition prep sessions are gold. I now walk into every audition room feeling prepared and confident. My booking rate has tripled.",
      imageSrc: student4,
    },
  ];

  return <Testimonials testimonials={testimonials} />;
}
