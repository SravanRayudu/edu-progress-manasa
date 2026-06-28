import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import './FaqSection.css';

const faqs = [
  {
    question: 'What makes EduTrack different from a generic student record tool?',
    answer: 'EduTrack combines premium design, modern workflows, and institutional-ready organization in a single polished experience.',
  },
  {
    question: 'Can it be used by schools and coaching centers alike?',
    answer: 'Yes. Its layout and experience are flexible for a wide range of educational environments.',
  },
  {
    question: 'Is the experience responsive?',
    answer: 'Absolutely. The interface is designed to feel excellent across desktop, tablet, and mobile devices.',
  },
  {
    question: 'Do you offer onboarding support?',
    answer: 'The product experience is built to be intuitive, helping teams get comfortable quickly with minimal friction.',
  },
  {
    question: 'Is this a complete product today?',
    answer: 'This phase focuses on the premium landing experience and reusable design system for the future product.',
  },
];

function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-section" id="contact">
      <Container>
        <SectionTitle
          eyebrow="FAQ"
          title="Questions teams often ask"
          description="A concise overview of how EduTrack is designed to support modern institutions."
        />
        <div className="faq-section__list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <article key={item.question} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
                <button className="faq-item__button" onClick={() => setOpenIndex(isOpen ? -1 : index)}>
                  <span>{item.question}</span>
                  <ChevronDown />
                </button>
                {isOpen && <p className="faq-item__answer">{item.answer}</p>}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default FaqSection;
