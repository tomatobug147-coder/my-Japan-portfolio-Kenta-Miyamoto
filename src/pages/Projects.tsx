import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';

import shopify1 from '@/assets/project-shopify-1.jpg';
import shopify2 from '@/assets/project-shopify-2.jpg';
import wordpress1 from '@/assets/project-wordpress-1.jpg';
import fullstack1 from '@/assets/project-fullstack-1.jpg';
import fullstack2 from '@/assets/project-fullstack-2.jpg';

const projects = [
  {
    id: 1,
    title: 'Luxury Ceramics E-commerce',
    titleJa: '高級陶器オンラインストア',
    category: 'Shopify',
    image: shopify1,
    description: 'A sophisticated Shopify store for Japanese luxury ceramics with custom product customization features.',
    descriptionJa: 'カスタム製品カスタマイズ機能を備えた日本の高級陶器のための洗練されたShopifyストア。',
    tech: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
  },
  {
    id: 2,
    title: 'Travel Blog WordPress',
    titleJa: '旅行ブログWordPress',
    category: 'WordPress',
    image: wordpress1,
    description: 'A beautiful travel blog for a Japanese tourism company with custom post types and advanced SEO.',
    descriptionJa: 'カスタム投稿タイプと高度なSEOを備えた日本の観光会社のための美しい旅行ブログ。',
    tech: ['WordPress', 'PHP', 'MySQL', 'JavaScript'],
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    titleJa: '分析ダッシュボード',
    category: 'Full-Stack',
    image: fullstack1,
    description: 'A comprehensive SaaS analytics platform built with React, Node.js, and MongoDB for real-time data visualization.',
    descriptionJa: 'リアルタイムデータ可視化のためにReact、Node.js、MongoDBで構築された包括的なSaaS分析プラットフォーム。',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express'],
  },
  {
    id: 4,
    title: 'Streetwear Fashion Store',
    titleJa: 'ストリートウェアファッションストア',
    category: 'Shopify',
    image: shopify2,
    description: 'A dynamic Shopify store for Japanese streetwear brand with custom checkout and inventory management.',
    descriptionJa: 'カスタムチェックアウトと在庫管理を備えた日本のストリートウェアブランドのための動的なShopifyストア。',
    tech: ['Shopify', 'React.js', 'Liquid', 'JavaScript'],
  },
  {
    id: 5,
    title: 'Restaurant Booking System',
    titleJa: 'レストラン予約システム',
    category: 'Full-Stack',
    image: fullstack2,
    description: 'A full-stack restaurant reservation system with Laravel backend, MySQL database, and real-time availability.',
    descriptionJa: 'Laravelバックエンド、MySQLデータベース、リアルタイム空席状況を備えたフルスタックレストラン予約システム。',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
  },
];

export const Projects = () => {
  const { t, language } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold gradient-text glow-text">
            {t('projects.title')}
          </h1>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={project.id}
              className="group overflow-hidden bg-card/30 backdrop-blur border-primary/10 hover:border-primary/30 hover:glow-primary transition-all duration-300 cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>
              <div className="p-6 space-y-3">
                <Badge variant="secondary" className="mb-2">
                  {project.category}
                </Badge>
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {language === 'en' ? project.title : project.titleJa}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {language === 'en' ? project.description : project.descriptionJa}
                </p>
                <div className="flex items-center gap-2 text-primary text-sm font-medium">
                  <span>{t('projects.viewDetails')}</span>
                  <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card/95 backdrop-blur-xl border-primary/20">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl gradient-text">
                  {language === 'en' ? selectedProject.title : selectedProject.titleJa}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full rounded-lg border border-primary/20 glow-primary"
                />
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">
                      {t('projects.techStack')}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="border-primary/30">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <p className="text-foreground/90 leading-relaxed">
                    {language === 'en' ? selectedProject.description : selectedProject.descriptionJa}
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
