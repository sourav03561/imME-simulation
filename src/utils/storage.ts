import { ActivityRecord, LanguageOption, ThemeOption, UserProfile } from '../types/imme';
import { createDemoActivities, createDemoProfile } from '../data/demoData';
import { DEFAULT_THEME, isThemeOption } from '../data/themes';

const STORAGE_KEYS = {
  PROFILE: 'imme_sim_profile_v1',
  ACTIVITIES: 'imme_sim_activities_v1',
  AUTH_SESSION: 'imme_sim_session_v1',
  LANGUAGE: 'imme_sim_language_v1',
  THEME: 'imme_sim_theme_v1',
};

export interface StoredSession {
  signedIn: boolean;
  email: string;
  isDemo: boolean;
}

export function loadProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return null;
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export function saveProfile(profile: UserProfile): void {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
}

export function loadActivities(): ActivityRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
    if (!raw) return [];
    return JSON.parse(raw) as ActivityRecord[];
  } catch {
    return [];
  }
}

export function saveActivities(activities: ActivityRecord[]): void {
  localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities));
}

export function loadSession(): StoredSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTH_SESSION);
    if (!raw) return null;
    return JSON.parse(raw) as StoredSession;
  } catch {
    return null;
  }
}

export function saveSession(session: StoredSession | null): void {
  if (!session) {
    localStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
  } else {
    localStorage.setItem(STORAGE_KEYS.AUTH_SESSION, JSON.stringify(session));
  }
}

export function loadLanguage(): LanguageOption | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
    if (raw === 'english' || raw === 'french' || raw === 'spanish') {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveLanguage(language: LanguageOption | null): void {
  if (!language) {
    localStorage.removeItem(STORAGE_KEYS.LANGUAGE);
  } else {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
  }
}

export function loadTheme(): ThemeOption | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.THEME);
    return isThemeOption(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function saveTheme(theme: ThemeOption | null): void {
  if (!theme) {
    localStorage.removeItem(STORAGE_KEYS.THEME);
  } else {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }
}

export function resetToDemoData(language: LanguageOption = 'english'): {
  profile: UserProfile;
  activities: ActivityRecord[];
  session: StoredSession;
} {
  const currentTheme = loadTheme() ?? loadProfile()?.theme ?? DEFAULT_THEME;
  const profile = { ...createDemoProfile(), language, theme: currentTheme };
  const activities = createDemoActivities(language);
  const session: StoredSession = {
    signedIn: true,
    email: profile.email,
    isDemo: true,
  };
  saveProfile(profile);
  saveActivities(activities);
  saveSession(session);
  saveLanguage(language);
  saveTheme(currentTheme);
  return { profile, activities, session };
}

export function clearAllSimulationData(): void {
  localStorage.removeItem(STORAGE_KEYS.PROFILE);
  localStorage.removeItem(STORAGE_KEYS.ACTIVITIES);
  localStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
  localStorage.removeItem(STORAGE_KEYS.LANGUAGE);
  localStorage.removeItem(STORAGE_KEYS.THEME);
}
