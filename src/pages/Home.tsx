import { useLanguage } from '@/contexts/LanguageContext';
import { HeroButton, GhostGlowButton } from '@/components/ui/button-variants';
import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home = () => {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
        <div className="space-y-4">
          <p className="text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: '0.1s' }}>
            {t('home.greeting')}
          </p>
          <h1
            className="text-6xl md:text-8xl font-bold gradient-text glow-text animate-scale-in"
            style={{ animationDelay: '0.2s' }}
          >
            Kenta Miyamoto
          </h1>
          <h2
            className="text-3xl md:text-4xl font-semibold text-primary animate-fade-in"
            style={{ animationDelay: '0.3s' }}
          >
            {t('home.role')}
          </h2>
          <p
            className="text-xl text-secondary animate-fade-in"
            style={{ animationDelay: '0.4s' }}
          >
            {t('home.subtitle')}
          </p>
        </div>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in"
          style={{ animationDelay: '0.5s' }}
        >
          <Link to="/projects">
            <HeroButton size="lg" className="group">
              {t('home.cta')}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </HeroButton>
          </Link>
          <Link to="/contact">
            <GhostGlowButton size="lg" className="group">
              <Mail className="mr-2 h-5 w-5" />
              {t('home.contact')}
            </GhostGlowButton>
          </Link>
        </div>

        <div className="pt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          {[
            { number: '5+', label: language === 'en' ? 'Years' : '年' },
            { number: '50+', label: language === 'en' ? 'Projects' : 'プロジェクト' },
            { number: '30+', label: language === 'en' ? 'Clients' : 'クライアント' },
          ].map((stat, index) => (
            <div
              key={index}
              className="animate-scale-in"
              style={{ animationDelay: `${0.6 + index * 0.1}s` }}
            >
              <div className="text-4xl font-bold gradient-text">{stat.number}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
