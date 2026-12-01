import { type Locale, useLocaleStore } from './localeStore';
import { translationsEn } from './translations.en';
import { translationsPt } from './translations.pt';

export function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return Object.entries(vars).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, String(value)),
    template
  );
}

export function getDictionary(locale: Locale) {
  return locale === 'pt' ? translationsPt : translationsEn;
}

export function useTranslation() {
  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);
  const toggleLocale = useLocaleStore((s) => s.toggleLocale);
  const t = getDictionary(locale);

  return {
    locale,
    setLocale,
    toggleLocale,
    t,
    fmt: formatTemplate,
  };
}
