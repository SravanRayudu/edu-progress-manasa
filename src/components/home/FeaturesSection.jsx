import { motion } from 'framer-motion';
import { Activity, Cloud, Lock, PieChart, Shield, Users } from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import './FeaturesSection.css';

const features = [
  { title: 'Student Management', description: 'Create polished student profiles and organize every detail in one place.', icon: Users },
  { title: 'Attendance', description: 'Track participation in real time with streamlined check-ins and reports.', icon: Activity },
  { title: 'Reports', description: 'Generate professional summaries for parents, faculty, and leadership.', icon: PieChart },
  { title: 'Analytics', description: 'Understand trends with clear visual insights and performance snapshots.', icon: Shield },
  { title: 'Authentication', description: 'Secure role-based access for administration, staff, and faculty.', icon: Lock },
  { title: 'Cloud Ready', description: 'Deploy confidently with a dependable, modern infrastructure foundation.', icon: Cloud },
];

function FeaturesSection() {
  return (
    <section className="features" id="features">
      <Container>
        <SectionTitle
          eyebrow="Features"
          title="Everything your institution needs to stay ahead"
          description="Designed for clarity, speed, and a premium experience from the first click."
        />
        <div className="features__grid">
          {features.map(({ title, description, icon: Icon }, index) => (
            <motion.article
              key={title}
              className="feature-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.06, duration: 0.36 }}
              whileHover={{ y: -8, scale: 1.01 }}
            >
              <div className="feature-card__icon">
                <Icon />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FeaturesSection;
