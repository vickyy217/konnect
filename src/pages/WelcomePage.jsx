import WelcomeNavbar from '../components/welcome/WelcomeNavbar';
import HeroSection from '../components/welcome/HeroSection';
import FeaturesSection from '../components/welcome/FeaturesSection';
import HowItWorksSection from '../components/welcome/HowItWorksSection';
import WelcomeFooter from '../components/welcome/WelcomeFooter';

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-white">
      <WelcomeNavbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
      </main>
      <WelcomeFooter />
    </div>
  );
}