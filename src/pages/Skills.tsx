import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';

const skillsData = {
  frontend: [
    { name: 'HTML', level: 95 },
    { name: 'CSS', level: 95 },
    { name: 'JavaScript', level: 92 },
    { name: 'React.js', level: 90 },
  ],
  backend: [
    { name: 'PHP', level: 90 },
    { name: 'Laravel', level: 88 },
    { name: 'Node.js', level: 85 },
    { name: 'Express', level: 85 },
    { name: 'MySQL', level: 88 },
    { name: 'MongoDB', level: 82 },
  ],
  cms: [
    { name: 'WordPress', level: 93 },
    { name: 'Shopify', level: 90 },
  ],
};

export const Skills = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold gradient-text glow-text">
            {t('skills.title')}
          </h1>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Frontend */}
          <Card className="p-8 bg-card/50 backdrop-blur border-primary/20 hover:glow-primary transition-all duration-300 animate-scale-in">
            <h2 className="text-2xl font-bold text-primary mb-6 glow-text">
              {t('skills.frontend')}
            </h2>
            <div className="space-y-4">
              {skillsData.frontend.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 animate-scale-in"
                      style={{
                        width: `${skill.level}%`,
                        animationDelay: `${index * 0.1}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Backend */}
          <Card className="p-8 bg-card/50 backdrop-blur border-secondary/20 hover:glow-secondary transition-all duration-300 animate-scale-in" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-2xl font-bold text-secondary mb-6 glow-text">
              {t('skills.backend')}
            </h2>
            <div className="space-y-4">
              {skillsData.backend.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-secondary to-primary rounded-full transition-all duration-1000 animate-scale-in"
                      style={{
                        width: `${skill.level}%`,
                        animationDelay: `${0.1 + index * 0.1}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* CMS */}
          <Card className="p-8 bg-card/50 backdrop-blur border-accent/20 hover:glow-primary transition-all duration-300 animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-2xl font-bold text-accent mb-6 glow-text">
              {t('skills.cms')}
            </h2>
            <div className="space-y-4">
              {skillsData.cms.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all duration-1000 animate-scale-in"
                      style={{
                        width: `${skill.level}%`,
                        animationDelay: `${0.2 + index * 0.1}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
