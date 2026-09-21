import { Clock, CreditCard, PawPrint, Cigarette, UserX, Users, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../data/translations';
import SectionHeader from '../../components/ui/SectionHeader';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const ruleIcons = [Clock, ShieldCheck, CreditCard, PawPrint, Cigarette, UserX, Users];

export default function RulesSection() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-app">
        <SectionHeader title={t(translations.rules.title)} />
        <div
          ref={ref}
          className={`flex gap-3 overflow-x-auto hide-scrollbar snap-x pb-2 ${
            isVisible ? 'animate-fade-in' : 'opacity-0'
          }`}
        >
          {translations.rules.items.map((rule, i) => {
            const Icon = ruleIcons[i];
            return (
              <div
                key={i}
                className="flex-shrink-0 w-[160px] snap-start bg-white rounded-xl p-4 text-center border border-gray-100"
              >
                <Icon className="w-6 h-6 text-forest-700 mx-auto mb-2" />
                <p className="text-xs text-gray-700 font-medium">{t(rule)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
