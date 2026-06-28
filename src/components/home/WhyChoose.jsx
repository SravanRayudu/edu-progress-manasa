import { motion } from 'framer-motion';
import { Compass, Layers, Zap } from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import heroIllustration from '../../assets/images/hero-illustration.png';
import './WhyChoose.css';

const reasons = [
  {
    title: 'Built for modern education teams',
    description: 'The interface balances power and calm so every workflow feels effortless.',
    icon: Compass,
  },
  {
    title: 'Flexible across institutions',
    description: 'Ideal for schools, colleges, universities, coaching centers, and training institutes.',
    icon: Layers,
  },
  {
    title: 'Fast onboarding experience',
    description: 'Launch quickly with a polished experience that feels premium from day one.',
    icon: Zap,
  },
];

function WhyChoose() {
  return (
    <section className="why-choose" id="about">
      <Container className="why-choose__container">
        <SectionTitle
          eyebrow="Why EduTrack"
          title="A premium experience that feels effortless"
          description="Every detail is crafted to feel modern, intuitive, and ready for growth."
          align="left"
        />
        <div className="why-choose__content">
          <motion.div
            className="why-choose__image"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <img src={heroIllustration} alt="EduTrack platform illustration" className="why-choose__panel" />
          </motion.div>
          <div className="why-choose__cards">
            {reasons.map(({ title, description, icon: Icon }, index) => (
              <motion.article
                key={title}
                className="why-choose__card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.07, duration: 0.34 }}
              >
                <div className="why-choose__icon"><Icon /></div>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default WhyChoose;
