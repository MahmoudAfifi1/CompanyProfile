import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    toast({
      title: 'تم إرسال رسالتك بنجاح!',
      description: 'سنتواصل معك في أقرب وقت ممكن',
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const contactInfo = [
    { icon: 'fa-map-marker-alt', label: 'العنوان', value: 'الرياض، المملكة العربية السعودية' },
    { icon: 'fa-phone', label: 'الهاتف', value: '+966 12 345 6789' },
    { icon: 'fa-envelope', label: 'البريد الإلكتروني', value: 'info@company.com' },
    { icon: 'fa-clock', label: 'ساعات العمل', value: 'الأحد - الخميس: 9:00 - 18:00' },
  ];

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground"
            data-testid="text-contact-title"
          >
            اتصل بنا
          </h2>
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
            data-testid="text-contact-description"
          >
            نحن هنا للإجابة على استفساراتك ومساعدتك
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-contact-info-${index}`}>
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <i
                      className={`fas ${info.icon} text-2xl text-primary`}
                      data-testid={`icon-contact-${index}`}
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1" data-testid={`text-contact-label-${index}`}>
                      {info.label}
                    </h3>
                    <p className="text-muted-foreground" data-testid={`text-contact-value-${index}`}>
                      {info.value}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-4">تابعنا على وسائل التواصل</h3>
                <div className="flex gap-4">
                  {['fa-facebook', 'fa-twitter', 'fa-linkedin', 'fa-instagram'].map((icon, index) => (
                    <button
                      key={index}
                      onClick={() => console.log('Social media clicked:', icon)}
                      className="hover-elevate active-elevate-2 p-3 rounded-md bg-primary-foreground/10"
                      data-testid={`button-social-${index}`}
                    >
                      <i className={`fab ${icon} text-2xl`} />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">أرسل لنا رسالة</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    الاسم
                  </label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="أدخل اسمك"
                    required
                    data-testid="input-name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    البريد الإلكتروني
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="your@email.com"
                    required
                    data-testid="input-email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    رقم الهاتف
                  </label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+966 XX XXX XXXX"
                    required
                    data-testid="input-phone"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    الرسالة
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="اكتب رسالتك هنا..."
                    rows={5}
                    required
                    data-testid="input-message"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  data-testid="button-submit"
                >
                  إرسال الرسالة
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
