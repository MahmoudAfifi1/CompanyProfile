import { useEffect, useRef, useState } from 'react';

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const sectionRef = useRef<HTMLElement>(null);

  const stats = [
    { value: 250, label: 'عميل سعيد', icon: 'fa-users' },
    { value: 500, label: 'مشروع مكتمل', icon: 'fa-project-diagram' },
    { value: 15, label: 'سنة خبرة', icon: 'fa-calendar-check' },
    { value: 98, label: 'نسبة الرضا', icon: 'fa-star', suffix: '%' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          
          stats.forEach((stat, index) => {
            let current = 0;
            const increment = stat.value / 50;
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.value) {
                current = stat.value;
                clearInterval(timer);
              }
              setCounts((prev) => {
                const newCounts = [...prev];
                newCounts[index] = Math.floor(current);
                return newCounts;
              });
            }, 30);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="py-16 md:py-24 lg:py-32 bg-primary text-primary-foreground"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center"
              data-testid={`stat-${index}`}
            >
              <i
                className={`fas ${stat.icon} text-4xl md:text-5xl mb-4 opacity-90`}
                data-testid={`icon-stat-${index}`}
              />
              <div
                className="text-4xl md:text-5xl font-bold mb-2"
                data-testid={`text-stat-value-${index}`}
              >
                {counts[index]}
                {stat.suffix || '+'}
              </div>
              <div
                className="text-lg md:text-xl opacity-90"
                data-testid={`text-stat-label-${index}`}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
