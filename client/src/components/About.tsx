import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import aboutImage from '@assets/generated_images/Team_collaboration_about_section_ba0ba212.png';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const values = [
    'التزام بالجودة والتميز',
    'فريق عمل محترف وخبير',
    'حلول مبتكرة ومخصصة',
    'دعم مستمر على مدار الساعة',
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 md:py-24 lg:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <img
              src={aboutImage}
              alt="فريق العمل"
              className="rounded-2xl shadow-lg w-full"
              data-testid="img-about"
            />
          </div>

          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground"
              data-testid="text-about-title"
            >
              من نحن
            </h2>
            <p
              className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6"
              data-testid="text-about-description-1"
            >
              نحن شركة رائدة في مجال تقديم الحلول المبتكرة والخدمات الاحترافية.
              نعمل منذ سنوات على مساعدة الشركات والمؤسسات في تحقيق أهدافها
              ورؤيتها من خلال تقديم أفضل الخدمات والحلول المتطورة.
            </p>
            <p
              className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8"
              data-testid="text-about-description-2"
            >
              فريقنا المتخصص يتميز بالخبرة الواسعة والمهارات العالية في مختلف
              المجالات، مما يمكننا من تقديم خدمات متكاملة تلبي احتياجات عملائنا
              بكفاءة ودقة عالية.
            </p>

            <div className="space-y-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                  data-testid={`item-value-${index}`}
                >
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="text-lg text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
