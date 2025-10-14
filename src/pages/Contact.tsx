import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Mail, MapPin, Github, Linkedin } from 'lucide-react';

export const Contact = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold gradient-text glow-text">
            {t('contact.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('contact.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-8 bg-card/50 backdrop-blur border-primary/20 hover:glow-primary transition-all duration-300 animate-scale-in group">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-primary">{t('contact.email')}</h3>
                <a
                  href="mailto:kenta.miyamoto@example.com"
                  className="text-foreground/80 hover:text-primary transition-colors"
                >
                  kenta.miyamoto@example.com
                </a>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-card/50 backdrop-blur border-secondary/20 hover:glow-secondary transition-all duration-300 animate-scale-in group" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-secondary/10 rounded-lg group-hover:bg-secondary/20 transition-colors">
                <MapPin className="h-6 w-6 text-secondary" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-secondary">{t('contact.location')}</h3>
                <p className="text-foreground/80">{t('contact.locationValue')}</p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-12 bg-card/30 backdrop-blur border-primary/10 animate-scale-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex flex-col items-center gap-8">
            <h2 className="text-2xl font-semibold gradient-text">Connect With Me</h2>
            <div className="flex gap-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-primary/10 rounded-full hover:bg-primary/20 hover:glow-primary transition-all duration-300 group"
              >
                <Github className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-secondary/10 rounded-full hover:bg-secondary/20 hover:glow-secondary transition-all duration-300 group"
              >
                <Linkedin className="h-8 w-8 text-secondary group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
