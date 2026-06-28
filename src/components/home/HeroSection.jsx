import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import heroIllustration from '../../assets/images/hero-illustration.png';
import './HeroSection.css';

function HeroSection() {
  return (
    <section className="hero" id="home">
      <Container className="hero__container">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="hero__eyebrow">Student Operations, Reimagined</p>
          <h1>Manage student records smarter, faster, and easier.</h1>
          <p className="hero__description">
            EduTrack brings admissions, attendance, analytics, and communication together in a polished platform built for modern institutions.
          </p>
          <div className="hero__actions">
            <Button variant="primary" size="lg" to="/login">
              Get Started <ArrowRight />
            </Button>
            <Button variant="outline" size="lg" href="#features">
              View Demo
            </Button>
          </div>
          <ul className="hero__points" aria-label="Highlights">
            <li><CheckCircle /> No clutter, just clarity</li>
            <li><CheckCircle /> Beautiful workflows for every team</li>
            <li><CheckCircle /> Built to scale with your growth</li>
          </ul>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          <div className="hero__illustration-wrapper">
            <div className="hero__illustration-fade" />
            <img src={heroIllustration} alt="EduTrack dashboard preview" className="hero__illustration" />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default HeroSection;
