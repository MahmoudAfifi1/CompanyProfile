export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: 'من نحن', href: '#about' },
      { label: 'فريق العمل', href: '#team' },
      { label: 'أعمالنا', href: '#portfolio' },
    ],
    services: [
      { label: 'الاستشارات', href: '#services' },
      { label: 'التحليل والتطوير', href: '#services' },
      { label: 'التقنية والابتكار', href: '#services' },
    ],
    contact: [
      { label: 'اتصل بنا', href: '#contact' },
      { label: 'الدعم الفني', href: '#contact' },
      { label: 'الشراكات', href: '#contact' },
    ],
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4" data-testid="text-footer-logo">
              شركتنا
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4" data-testid="text-footer-description">
              نحن شركة رائدة في تقديم الحلول المبتكرة والخدمات الاحترافية لمساعدة
              الشركات على النمو والتطور.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4" data-testid="text-footer-company-title">الشركة</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors hover-elevate p-1 rounded-md"
                    data-testid={`link-footer-company-${index}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4" data-testid="text-footer-services-title">الخدمات</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors hover-elevate p-1 rounded-md"
                    data-testid={`link-footer-services-${index}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4" data-testid="text-footer-contact-title">التواصل</h4>
            <ul className="space-y-2">
              {footerLinks.contact.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors hover-elevate p-1 rounded-md"
                    data-testid={`link-footer-contact-${index}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-center" data-testid="text-footer-copyright">
            © {currentYear} شركتنا. جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-4">
            {[
              { icon: 'fa-facebook', label: 'فيسبوك' },
              { icon: 'fa-twitter', label: 'تويتر' },
              { icon: 'fa-linkedin', label: 'لينكد إن' },
              { icon: 'fa-instagram', label: 'إنستغرام' },
            ].map((social, index) => (
              <button
                key={index}
                onClick={() => console.log('Social clicked:', social.label)}
                className="hover-elevate active-elevate-2 p-2 rounded-full"
                data-testid={`button-footer-social-${index}`}
                aria-label={social.label}
              >
                <i className={`fab ${social.icon} text-xl text-muted-foreground hover:text-primary transition-colors`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
