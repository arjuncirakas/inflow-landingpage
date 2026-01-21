import { useEffect } from 'react';
import {
  Navbar,
  Hero,
  Features,
  FinanceGovernance,
  Intelligence,
  ProcessSteps,
  Footer,
} from './components';

function App() {
  // Reveal animation on scroll
  useEffect(() => {
    const handleReveal = () => {
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          el.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleReveal);
    // Initial check
    handleReveal();

    return () => window.removeEventListener('scroll', handleReveal);
  }, []);

  return (
    <div className="bg-white selection:bg-[#15C0A1] selection:text-white overflow-x-hidden p-10">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <FinanceGovernance />
        <Intelligence />
        <ProcessSteps />
      </main>
      <Footer />
    </div>
  );
}

export default App;
