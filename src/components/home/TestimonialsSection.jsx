import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import './TestimonialsSection.css';

const testimonials = [
  {
    name: 'Amara Shah',
    title: 'Head of Admissions',
    quote: 'EduTrack helps our team stay organized, polished, and proactive without ever feeling overwhelming.',
  },
  {
    name: 'David Kim',
    title: 'Operations Lead',
    quote: 'The design feels premium and the workflow is genuinely intuitive for every stakeholder.',
  },
  {
    name: 'Lina Torres',
    title: 'Academic Director',
    quote: 'It gives our institution the modern operational feel we were looking for in one place.',
  },
];

function TestimonialsSection() {
  return (
    <section className="testimonials" id="contact">
      <Container>
        <SectionTitle
          eyebrow="Success Stories"
          title="What institutions say about EduTrack"
          description="Teams choose EduTrack for its clarity, speed, and calm experience."
        />
        <div className="testimonials__grid">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              className="testimonial-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.06, duration: 0.35 }}
            >
              <div className="testimonial-card__stars" aria-label="Five star rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <p>“{item.quote}”</p>
              <div className="testimonial-card__person">
                <div className="testimonial-card__avatar">{item.name.split(' ').map((word) => word[0]).join('')}</div>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.title}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default TestimonialsSection;
