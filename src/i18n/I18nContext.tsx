import React, { createContext, useContext } from 'react';
import { LanguageOption } from '../types/imme';
import { en, TranslationDict } from './en';
import { fr } from './fr';
import { es } from './es';

const DICTIONARIES: Record<LanguageOption, TranslationDict> = {
  english: en,
  french: fr,
  spanish: es,
};

const LOCALES: Record<LanguageOption, string> = {
  english: 'en-US',
  french: 'fr-FR',
  spanish: 'es-ES',
};

interface I18nContextValue {
  language: LanguageOption;
  locale: string;
  t: TranslationDict;
}

const I18nContext = createContext<I18nContextValue>({
  language: 'english',
  locale: 'en-US',
  t: en,
});

export const I18nProvider: React.FC<{
  language: LanguageOption | null | undefined;
  children: React.ReactNode;
}> = ({ language, children }) => {
  const activeLang: LanguageOption = language || 'english';
  return (
    <I18nContext.Provider
      value={{
        language: activeLang,
        locale: LOCALES[activeLang],
        t: DICTIONARIES[activeLang],
      }}
    >
      {children}
    </I18nContext.Provider>
  );
};

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}

export function formatTemplate(
  template: string,
  vars: Record<string, string | number>
): string {
  return Object.entries(vars).reduce(
    (acc, [key, val]) => acc.replace(new RegExp(`\\{${key}\\}`, 'g'), String(val)),
    template
  );
}
