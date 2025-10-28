import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import ceo from '@assets/generated_images/Professional_businessman_portrait_9cc6ad4a.png';
import cto from '@assets/generated_images/Professional_businesswoman_portrait_3691fa9f.png';
import dev from '@assets/generated_images/Young_professional_developer_portrait_4c195465.png';
import manager from '@assets/generated_images/Professional_manager_portrait_a31cb696.png';

export default function Team() {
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

  const team = [
    {
      name: 'أحمد محمد',
      position: 'المدير التنفيذي',
      image: ceo,
      social: {
        linkedin: '#',
        twitter: '#',
        email: '#',
      },
    },
    {
      name: 'فاطمة أحمد',
      position: 'مديرة التقنية',
      image: cto,
      social: {
        linkedin: '#',
        twitter: '#',
        email: '#',
      },
    },
    {
      name: 'خالد عبدالله',
      position: 'مطور أول',
      image: dev,
      social: {
        linkedin: '#',
        twitter: '#',
        email: '#',
      },
    },
    {
      name: 'سارة عمر',
      position: 'مديرة المشاريع',
      image: manager,
      social: {
        linkedin: '#',
        twitter: '#',
        email: '#',
      },
    },
  ];

  return (
    <section
      id="team"
      ref={sectionRef}
      className="py-16 md:py-24 lg:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground"
            data-testid="text-team-title"
          >
            فريق العمل
          </h2>
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
            data-testid="text-team-description"
          >
            تعرف على فريقنا المحترف من الخبراء المتخصصين
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <Card
              key={index}
              className={`hover-elevate transition-all duration-300 hover:shadow-lg ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              data-testid={`card-team-${index}`}
            >
              <CardContent className="p-6 text-center">
                <div className="mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-primary/10"
                    data-testid={`img-team-${index}`}
                  />
                </div>
                <h3
                  className="text-xl font-bold mb-2 text-foreground"
                  data-testid={`text-team-name-${index}`}
                >
                  {member.name}
                </h3>
                <p
                  className="text-muted-foreground mb-4"
                  data-testid={`text-team-position-${index}`}
                >
                  {member.position}
                </p>
                <div className="flex justify-center gap-3">
                  <a
                    href={member.social.linkedin}
                    onClick={(e) => {
                      e.preventDefault();
                      console.log('LinkedIn clicked for', member.name);
                    }}
                    className="hover-elevate p-2 rounded-md"
                    data-testid={`link-linkedin-${index}`}
                  >
                    <i className="fab fa-linkedin text-xl text-primary" />
                  </a>
                  <a
                    href={member.social.twitter}
                    onClick={(e) => {
                      e.preventDefault();
                      console.log('Twitter clicked for', member.name);
                    }}
                    className="hover-elevate p-2 rounded-md"
                    data-testid={`link-twitter-${index}`}
                  >
                    <i className="fab fa-twitter text-xl text-primary" />
                  </a>
                  <a
                    href={member.social.email}
                    onClick={(e) => {
                      e.preventDefault();
                      console.log('Email clicked for', member.name);
                    }}
                    className="hover-elevate p-2 rounded-md"
                    data-testid={`link-email-${index}`}
                  >
                    <i className="fas fa-envelope text-xl text-primary" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
