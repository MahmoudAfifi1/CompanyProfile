import { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: 'fa-lightbulb',
      title: 'الاستشارات الإدارية',
      description:
        'نقدم استشارات متخصصة لمساعدة شركتك على اتخاذ القرارات الاستراتيجية الصحيحة وتحسين الأداء العام.',
    },
    {
      icon: 'fa-chart-line',
      title: 'التحليل والتطوير',
      description:
        'خدمات تحليل شاملة وحلول تطوير مبتكرة لتحسين عمليات الأعمال وزيادة الكفاءة.',
    },
    {
      icon: 'fa-laptop-code',
      title: 'التقنية والابتكار',
      description:
        'حلول تقنية متقدمة ومبتكرة تساعدك على مواكبة التطورات الرقمية والتكنولوجية.',
    },
    {
      icon: 'fa-users',
      title: 'إدارة الموارد البشرية',
      description:
        'استراتيجيات فعالة لإدارة الموارد البشرية وتطوير الكفاءات وبناء فرق عمل قوية.',
    },
    {
      icon: 'fa-bullhorn',
      title: 'التسويق الرقمي',
      description:
        'خطط تسويقية رقمية شاملة لتعزيز حضورك الإلكتروني والوصول إلى جمهورك المستهدف.',
    },
    {
      icon: 'fa-handshake',
      title: 'الشراكات الاستراتيجية',
      description:
        'بناء شراكات قوية ومستدامة تساعد على تحقيق النمو وتوسيع نطاق الأعمال.',
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-16 md:py-24 lg:py-32 bg-muted/30"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground"
            data-testid="text-services-title"
          >
            خدماتنا
          </h2>
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
            data-testid="text-services-description"
          >
            نقدم مجموعة متكاملة من الخدمات الاحترافية التي تلبي احتياجات عملائنا
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`hover-elevate transition-all duration-300 hover:shadow-lg ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              data-testid={`card-service-${index}`}
            >
              <CardHeader>
                <div className="mb-4">
                  <i
                    className={`fas ${service.icon} text-5xl text-primary`}
                    data-testid={`icon-service-${index}`}
                  />
                </div>
                <CardTitle className="text-xl md:text-2xl" data-testid={`text-service-title-${index}`}>
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed" data-testid={`text-service-description-${index}`}>
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
