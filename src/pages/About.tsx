import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { GraduationCap, Code2, Briefcase } from 'lucide-react';

export const About = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold gradient-text glow-text">
            {t('about.title')}
          </h1>
        </div>

        <Card className="p-8 bg-card/50 backdrop-blur border-primary/20 glow-primary animate-scale-in">
          <div className="flex items-start gap-4 mb-4">
            <Code2 className="h-8 w-8 text-primary flex-shrink-0" />
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-primary">
                {t('home.role')}
              </h2>
              <p className="text-foreground/90 leading-relaxed">
                {t('about.intro')}
              </p>
              <p className="text-foreground/90 leading-relaxed">
                {t('about.expertise')}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-8 bg-card/50 backdrop-blur border-secondary/20 glow-secondary animate-scale-in" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-start gap-4">
            <GraduationCap className="h-8 w-8 text-secondary flex-shrink-0" />
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-secondary">
                {t('about.education')}
              </h2>
              <div className="space-y-2">
                <h3 className="text-xl font-medium text-foreground">
                  {t('about.university')}
                </h3>
                <p className="text-primary font-medium">{t('about.universityName')}</p>
                <p className="text-muted-foreground">{t('about.graduationYear')}</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Code2, title: 'Frontend', count: '6+' },
            { icon: Briefcase, title: 'Backend', count: '7+' },
            { icon: GraduationCap, title: 'CMS', count: '2+' },
          ].map((item, index) => (
            <Card
              key={index}
              className="p-6 bg-card/30 backdrop-blur border-primary/10 hover:border-primary/30 hover:glow-primary transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <item.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-3xl font-bold gradient-text">{item.count}</p>
              <p className="text-sm text-muted-foreground mt-1">Technologies</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
