import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import {
  Activity, Baby, Heart, Palette,
  Wind, Brain, Scissors, Sun,
} from 'lucide-react';

const services = [
  { key: 'chronic', icon: Activity },
  { key: 'child', icon: Baby },
  { key: 'women', icon: Heart },
  { key: 'skin', icon: Palette },
  { key: 'allergy', icon: Wind },
  { key: 'stress', icon: Brain },
  { key: 'hair', icon: Scissors },
  { key: 'wellness', icon: Sun },
];

const Services = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-20 md:py-28 bg-sage-light/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">{t('services.title')}</h2>
          <p className="text-lg text-muted-foreground">{t('services.subtitle')}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {services.map(({ key, icon: Icon }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Card className="h-full bg-card border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 font-serif-display text-lg">
                    {t(`services.${key}.title`)}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {t(`services.${key}.desc`)}
                  </p>
                  <span className="text-xs font-medium text-primary hover:underline">
                    {t('services.learn')} →
                  </span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
