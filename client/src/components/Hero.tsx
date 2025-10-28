import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/Modern_office_hero_image_c3fe941b.png';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center text-white">
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000"
          data-testid="text-hero-title"
        >
          نبني المستقبل معاً
        </h1>
        <p
          className="text-xl md:text-2xl lg:text-3xl mb-8 text-white/90 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200"
          data-testid="text-hero-subtitle"
        >
          شركة رائدة في تقديم الحلول المبتكرة والخدمات الاحترافية
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          <Button
            size="lg"
            className="text-lg px-8 py-6 bg-primary text-primary-foreground border border-primary-border"
            onClick={() => scrollToSection('contact')}
            data-testid="button-hero-cta-primary"
          >
            تواصل معنا
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 bg-background/10 backdrop-blur-sm text-white border-white/30 hover:bg-background/20"
            onClick={() => scrollToSection('services')}
            data-testid="button-hero-cta-secondary"
          >
            استكشف خدماتنا
          </Button>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce cursor-pointer hover-elevate p-2 rounded-full"
        data-testid="button-scroll-indicator"
      >
        <ChevronDown className="h-8 w-8" />
      </button>
    </section>
  );
}
