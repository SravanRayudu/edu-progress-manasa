import Container from '../ui/Container';
import Button from '../ui/Button';
import './CtaSection.css';

function CtaSection() {
  return (
    <section className="cta-section" id="contact">
      <Container>
        <div className="cta-section__box">
          <h2>Ready to simplify student management?</h2>
          <p>Bring clarity, automation, and polish to your institution with a premium workflow experience.</p>
          <div className="cta-section__actions">
            <Button variant="primary" size="lg" to="/login">Get Started</Button>
            <Button variant="outline" size="lg" href="mailto:hello@edutrack.com">Contact Us</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CtaSection;
