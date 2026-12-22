import { HeroSection } from '../components/HeroSection';
import { Frankenstein } from '../components/Frankenstein';
import { Modules } from '../components/Modules';
import { ProcessSteps } from '../components/ProcessSteps';
import { MidPageCTA } from '../components/MidPageCTA';

// Narrativa do Manifesto: problema → Company Brain → método → diagnóstico.
export function Home() {
  return (
    <>
      <HeroSection />
      <Frankenstein />
      <Modules />
      <ProcessSteps />
      <MidPageCTA />
    </>
  );
}
