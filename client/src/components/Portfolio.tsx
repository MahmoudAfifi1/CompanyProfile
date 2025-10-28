import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import project1 from '@assets/generated_images/Corporate_building_portfolio_9b69d8de.png';
import project2 from '@assets/generated_images/Business_meeting_portfolio_809004d7.png';
import project3 from '@assets/generated_images/Tech_workspace_portfolio_2add3f59.png';
import project4 from '@assets/generated_images/Corporate_project_presentation_828f04e2.png';
import project5 from '@assets/generated_images/Digital_innovation_dashboard_5d147408.png';
import project6 from '@assets/generated_images/Business_partnership_handshake_d507016a.png';

export default function Portfolio() {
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

  const projects = [
    {
      title: 'مشروع تطوير المقر الرئيسي',
      category: 'العمارة والبنية التحتية',
      image: project1,
    },
    {
      title: 'استراتيجية التحول الرقمي',
      category: 'الاستشارات الإدارية',
      image: project2,
    },
    {
      title: 'تطوير منصة تقنية متكاملة',
      category: 'التقنية والبرمجة',
      image: project3,
    },
    {
      title: 'حلول الأعمال الذكية',
      category: 'الابتكار والتطوير',
      image: project4,
    },
    {
      title: 'نظام إدارة البيانات',
      category: 'تحليل البيانات',
      image: project5,
    },
    {
      title: 'شراكات استراتيجية ناجحة',
      category: 'التطوير المؤسسي',
      image: project6,
    },
  ];

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-16 md:py-24 lg:py-32 bg-muted/30"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground"
            data-testid="text-portfolio-title"
          >
            أعمالنا
          </h2>
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
            data-testid="text-portfolio-description"
          >
            نفخر بإنجازاتنا ومشاريعنا الناجحة مع عملائنا
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`overflow-hidden hover-elevate transition-all duration-300 hover:shadow-lg group cursor-pointer ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => console.log('Project clicked:', project.title)}
              data-testid={`card-portfolio-${index}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  data-testid={`img-portfolio-${index}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="text-sm mb-2 opacity-90" data-testid={`text-portfolio-category-${index}`}>
                      {project.category}
                    </p>
                    <h3 className="text-xl font-bold" data-testid={`text-portfolio-title-${index}`}>
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
