import { useLanguage } from '@/contexts/LanguageContext';
import { Leaf } from 'lucide-react';

const navKeys = ['home', 'about', 'services', 'whatwedo', 'faq', 'contact', 'appointment'] as const;
const sectionIds = ['home', 'about', 'services', 'whatwedo', 'faq', 'contact', 'appointment'];

const Footer = () => {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-foreground text-primary-foreground py-14">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Logo & tagline */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="h-6 w-6 text-gold" />
              <span className="font-serif-display text-xl font-bold">Raphael Homeocare</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">{t('footer.tagline')}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-gold">{t('footer.quicklinks')}</h3>
            <div className="flex flex-col gap-2">
              {navKeys.map((key, i) => (
                <button
                  key={key}
                  onClick={() => scrollTo(sectionIds[i])}
                  className="text-left text-sm text-primary-foreground/70 hover:text-gold transition-colors"
                >
                  {t(`nav.${key}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-gold">{t('footer.contactus')}</h3>
            <div className="space-y-2 text-sm text-primary-foreground/70">
              <p>{t('contact.address')}</p>
              <p>{t('contact.phone')}</p>
              <p>{t('contact.email')}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-6 text-center">
          <p className="text-xs text-primary-foreground/50">{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
