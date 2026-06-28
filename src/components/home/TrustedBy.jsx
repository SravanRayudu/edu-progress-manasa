import { BookOpen, Briefcase, Cpu, Layers, Monitor } from 'lucide-react';
import Container from '../ui/Container';
import './TrustedBy.css';

const brands = [
  { label: 'Schools', icon: Monitor },
  { label: 'Colleges', icon: Briefcase },
  { label: 'Universities', icon: BookOpen },
  { label: 'Institutes', icon: Layers },
  { label: 'Training Centers', icon: Cpu },
];

function TrustedBy() {
  return (
    <section className="trusted-by" aria-label="Trusted by leading institutions">
      <Container>
        <p className="trusted-by__label">Trusted by modern learning institutions</p>
        <div className="trusted-by__logos">
          {brands.map(({ label, icon: Icon }) => (
            <div key={label} className="trusted-by__logo">
              <Icon />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default TrustedBy;
