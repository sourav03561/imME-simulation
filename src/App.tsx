import React, { useEffect, useState } from 'react';
import {
  ActivityRecord,
  DZId,
  LanguageOption,
  ScreenId,
  ThemeOption,
  UserProfile,
} from './types/imme';
import {
  createBlankProfile,
  createDemoActivities,
  createDemoProfile,
  createEmptyActivityDraft,
} from './data/demoData';
import {
  clearAllSimulationData,
  loadActivities,
  loadLanguage,
  loadProfile,
  loadSession,
  loadTheme,
  resetToDemoData,
  saveActivities,
  saveLanguage,
  saveProfile,
  saveSession,
  saveTheme,
} from './utils/storage';
import { interpretActivityDescription } from './utils/aiEngine';
import { addDaysToDateStr, calculateDurationMinutes } from './utils/timeUtils';
import { I18nProvider, useI18n } from './i18n/I18nContext';
import { DEFAULT_THEME, ThemeProvider, applyThemeToDocument } from './data/themes';

// Screens
import { SplashScreen } from './screens/SplashScreen';
import { LanguageScreen } from './screens/LanguageScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { GenderSpectrumScreen } from './screens/GenderSpectrumScreen';
import { DisabilityProfileScreen } from './screens/DisabilityProfileScreen';
import { FaceBankScreen } from './screens/FaceBankScreen';
import { ProfileReviewScreen } from './screens/ProfileReviewScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ActivityDescriptionScreen } from './screens/ActivityDescriptionScreen';
import { ActivityClarificationScreen } from './screens/ActivityClarificationScreen';
import { CoinZoneScreen } from './screens/CoinZoneScreen';
import { ActivityTimeScreen } from './screens/ActivityTimeScreen';
import { ActivityPeopleScreen } from './screens/ActivityPeopleScreen';
import { ActivityEnvironmentScreen } from './screens/ActivityEnvironmentScreen';
import { ElementsOverviewScreen } from './screens/ElementsOverviewScreen';
import { Cms1Screen } from './screens/Cms1Screen';
import { Cms2Screen } from './screens/Cms2Screen';
import { Cms3Screen } from './screens/Cms3Screen';
import { Cms4Screen } from './screens/Cms4Screen';
import { Cms5Screen } from './screens/Cms5Screen';
import { Cms6Screen } from './screens/Cms6Screen';
import { IntellectualMentalScreen } from './screens/IntellectualMentalScreen';
import { ActivityReviewScreen } from './screens/ActivityReviewScreen';
import { ActivityIntelligenceScreen } from './screens/ActivityIntelligenceScreen';
import { ActivityHistoryScreen } from './screens/ActivityHistoryScreen';
import { ActivityDetailsScreen } from './screens/ActivityDetailsScreen';
import { SettingsScreen } from './screens/SettingsScreen';

export function App() {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageOption | null>(() => {
    return loadLanguage() || loadProfile()?.language || null;
  });
  const [selectedTheme, setSelectedTheme] = useState<ThemeOption>(() => {
    return loadTheme() || loadProfile()?.theme || DEFAULT_THEME;
  });

  useEffect(() => {
    applyThemeToDocument(selectedTheme);
  }, [selectedTheme]);

  return (
    <ThemeProvider theme={selectedTheme}>
      <I18nProvider language={selectedLanguage}>
        <AppInner
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
          selectedTheme={selectedTheme}
          setSelectedTheme={setSelectedTheme}
        />
      </I18nProvider>
    </ThemeProvider>
  );
}

function AppInner({
  selectedLanguage,
  setSelectedLanguage,
  selectedTheme,
  setSelectedTheme,
}: {
  selectedLanguage: LanguageOption | null;
  setSelectedLanguage: React.Dispatch<React.SetStateAction<LanguageOption | null>>;
  selectedTheme: ThemeOption;
  setSelectedTheme: React.Dispatch<React.SetStateAction<ThemeOption>>;
}) {
  const { t } = useI18n();
  const [screen, setScreen] = useState<ScreenId>('splash');
  const [profile, setProfile] = useState<UserProfile>(() => {
    return loadProfile() || createBlankProfile();
  });
  const [activities, setActivities] = useState<ActivityRecord[]>(() => {
    return loadActivities();
  });
  const [hasStoredProfile, setHasStoredProfile] = useState<boolean>(() => {
    return Boolean(loadProfile());
  });

  // Flow context states
  const [profileFlowMode, setProfileFlowMode] = useState<
    'onboarding' | 'review-edit' | 'settings-edit'
  >('onboarding');
  const [profileInitialSection, setProfileInitialSection] = useState<
    'personal' | 'language' | 'theme'
  >('personal');

  const [draft, setDraft] = useState<ActivityRecord>(() => createEmptyActivityDraft());
  const [clarificationMeta, setClarificationMeta] = useState<{
    question: string;
    options: string[];
  }>({ question: 'What was your role?', options: ['Participant', 'Organizer or volunteer', 'Both', 'Other'] });
  const [manualCoinMode, setManualCoinMode] = useState(false);
  const [activitySubFlow, setActivitySubFlow] = useState<
    'guided' | 'review-edit' | 'explore-elements'
  >('guided');
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);

  // Sync profile and activities to localStorage whenever changed (after initial mount)
  useEffect(() => {
    if (hasStoredProfile) {
      saveProfile(profile);
    }
  }, [profile, hasStoredProfile]);

  useEffect(() => {
    if (hasStoredProfile) {
      saveActivities(activities);
    }
  }, [activities, hasStoredProfile]);

  // Helper to update profile and persist
  const updateProfile = (next: UserProfile) => {
    setProfile(next);
    setHasStoredProfile(true);
    saveProfile(next);
    if (next.language) {
      setSelectedLanguage(next.language);
      saveLanguage(next.language);
    }
    if (next.theme) {
      setSelectedTheme(next.theme);
      saveTheme(next.theme);
    }
  };

  // Account entry handlers
  const handleCreateAccount = (email: string) => {
    const blank: UserProfile = {
      ...createBlankProfile(email),
      language: selectedLanguage,
      theme: selectedTheme,
    };
    setProfile(blank);
    setActivities([]);
    setHasStoredProfile(true);
    saveProfile(blank);
    saveActivities([]);
    saveSession({ signedIn: true, email, isDemo: false });
    setProfileFlowMode('onboarding');
    setProfileInitialSection('personal');
    setScreen('profile');
  };

  const handleSignIn = (email: string) => {
    const existing = loadProfile();
    if (existing) {
      const mergedLang = selectedLanguage ?? existing.language ?? null;
      const updatedExisting: UserProfile = {
        ...existing,
        email: email || existing.email,
        language: mergedLang,
      };
      setProfile(updatedExisting);
      saveProfile(updatedExisting);
      setActivities(loadActivities());
      saveSession({
        signedIn: true,
        email: email || existing.email,
        isDemo: existing.isDemo,
      });
      setScreen('home');
    }
  };

  // Start new activity logging flow
  const startNewActivity = () => {
    setDraft(createEmptyActivityDraft());
    setActivitySubFlow('guided');
    setManualCoinMode(false);
    setScreen('activity-description');
  };

  // Handle Activity Description -> AI interpretation
  const handleDescriptionContinue = ({
    name,
    description: descriptionText,
  }: {
    name: string;
    description: string;
  }) => {
    const result = interpretActivityDescription(
      `${name} ${descriptionText}`.trim(),
      undefined,
      selectedLanguage ?? 'english'
    );

    const nextStart = result.extractedStartTime ?? draft.startTime;
    const nextEnd = result.extractedEndTime ?? draft.endTime;
    const nextFollowing =
      result.extractedFollowingDay !== undefined
        ? result.extractedFollowingDay
        : draft.followingDay;
    const nextEndDate = nextFollowing
      ? addDaysToDateStr(draft.date, 1)
      : draft.date;
    const nextDuration = calculateDurationMinutes(
      draft.date,
      nextStart,
      nextEndDate,
      nextEnd,
      nextFollowing
    );

    setDraft((prev) => ({
      ...prev,
      name,
      description: descriptionText,
      developmentalZone: result.suggestedZone,
      aiSuggestedZone: result.suggestedZone,
      aiExplanation: result.explanation,
      isSleep: result.isSleep,
      cms3: result.isSleep
        ? 'Sleep'
        : prev.cms3 ?? result.suggestedTimeCategory ?? null,
      startTime: nextStart,
      endTime: nextEnd,
      followingDay: nextFollowing,
      endDate: nextEndDate,
      durationMinutes: nextDuration > 0 ? nextDuration : prev.durationMinutes,
    }));

    if (activitySubFlow === 'review-edit') {
      setScreen('activity-review');
      return;
    }

    if (result.needsClarification && result.clarificationQuestion && result.clarificationOptions) {
      setClarificationMeta({
        question: result.clarificationQuestion,
        options: result.clarificationOptions,
      });
      setScreen('activity-clarification');
    } else {
      setManualCoinMode(false);
      setScreen('activity-coin');
    }
  };

  // Handle Clarification -> re-interpret with role
  const handleClarificationContinue = (role: string, additionalContext: string) => {
    const result = interpretActivityDescription(
      `${draft.name || ''} ${draft.description}`.trim(),
      role,
      selectedLanguage ?? 'english'
    );
    setDraft((prev) => ({
      ...prev,
      clarification: {
        question: clarificationMeta.question,
        role,
        additionalContext,
      },
      developmentalZone: result.suggestedZone,
      aiSuggestedZone: result.suggestedZone,
      aiExplanation: result.explanation,
      cms3: prev.cms3 ?? result.suggestedTimeCategory ?? null,
    }));
    setManualCoinMode(false);
    setScreen('activity-coin');
  };

  // Save or Draft Activity
  const persistDraftAs = (status: 'saved' | 'draft') => {
    const record: ActivityRecord = {
      ...draft,
      status,
      updatedAt: new Date().toISOString(),
    };
    setActivities((prev) => {
      const exists = prev.some((a) => a.id === record.id);
      const next = exists
        ? prev.map((a) => (a.id === record.id ? record : a))
        : [record, ...prev];
      saveActivities(next);
      return next;
    });
  };

  const handleOpenExistingForEdit = (id: string) => {
    const target = activities.find((a) => a.id === id);
    if (!target) return;
    setDraft({
      contributions: { i: null, m: null },
      ...target,
    });
    setActivitySubFlow('review-edit');
    setScreen('activity-review');
  };

  const handleDeleteActivity = (id: string) => {
    setActivities((prev) => {
      const next = prev.filter((a) => a.id !== id);
      saveActivities(next);
      return next;
    });
    if (selectedActivityId === id) {
      setSelectedActivityId(null);
    }
  };

  // Screen rendering switch
  switch (screen) {
    case 'splash':
      return <SplashScreen onDone={() => setScreen('language')} />;

    case 'language':
      return (
        <LanguageScreen
          initialLanguage={selectedLanguage}
          onSelectLanguage={(lang) => {
            setSelectedLanguage(lang);
            saveLanguage(lang);
          }}
          onContinue={(lang) => {
            setSelectedLanguage(lang);
            saveLanguage(lang);
            if (hasStoredProfile) {
              updateProfile({ ...profile, language: lang });
            }
            setScreen('welcome');
          }}
        />
      );

    case 'welcome': {
      const existingSession = loadSession();
      return (
        <WelcomeScreen
          hasExistingProfile={hasStoredProfile}
          existingEmail={existingSession?.email || profile.email}
          selectedLanguage={selectedLanguage}
          onChangeLanguage={() => setScreen('language')}
          onCreateAccount={handleCreateAccount}
          onSignIn={handleSignIn}
        />
      );
    }

    case 'profile':
      return (
        <ProfileScreen
          profile={profile}
          initialSection={profileInitialSection}
          onUpdateProfile={updateProfile}
          onNavigate={(target) => setScreen(target)}
          onSaveAndContinue={() => {
            if (profileFlowMode === 'onboarding') {
              setScreen(profile.gender.confirmed ? 'profile-review' : 'gender');
            } else if (profileFlowMode === 'review-edit') {
              setScreen('profile-review');
            } else {
              setScreen('settings');
            }
          }}
          onCompleteLater={() => setScreen('home')}
          onBack={() =>
            setScreen(
              profileFlowMode === 'settings-edit'
                ? 'settings'
                : profileFlowMode === 'review-edit'
                ? 'profile-review'
                : 'welcome'
            )
          }
        />
      );

    case 'gender':
      return (
        <GenderSpectrumScreen
          gender={profile.gender}
          onConfirm={(nextGender) => {
            updateProfile({ ...profile, gender: nextGender });
            if (profileFlowMode === 'onboarding') {
              setScreen('disability');
            } else if (profileFlowMode === 'review-edit') {
              setScreen('profile-review');
            } else {
              setScreen('settings');
            }
          }}
          onBack={() =>
            setScreen(
              profileFlowMode === 'settings-edit'
                ? 'settings'
                : profileFlowMode === 'review-edit'
                ? 'profile-review'
                : 'profile'
            )
          }
        />
      );

    case 'disability':
      return (
        <DisabilityProfileScreen
          disability={profile.disability}
          onSave={(nextDisability) => {
            updateProfile({ ...profile, disability: nextDisability });
            if (profileFlowMode === 'onboarding') {
              setScreen('facebank');
            } else if (profileFlowMode === 'review-edit') {
              setScreen('profile-review');
            } else {
              setScreen('settings');
            }
          }}
          onSkip={() => {
            updateProfile({
              ...profile,
              disability: { ...profile.disability, skipped: true },
            });
            if (profileFlowMode === 'onboarding') {
              setScreen('facebank');
            } else if (profileFlowMode === 'review-edit') {
              setScreen('profile-review');
            } else {
              setScreen('settings');
            }
          }}
          onBack={() =>
            setScreen(
              profileFlowMode === 'settings-edit'
                ? 'settings'
                : profileFlowMode === 'review-edit'
                ? 'profile-review'
                : 'gender'
            )
          }
        />
      );

    case 'facebank':
      return (
        <FaceBankScreen
          faceBank={profile.faceBank}
          onSave={(nextBank) => {
            updateProfile({ ...profile, faceBank: nextBank });
            if (profileFlowMode === 'onboarding') {
              setScreen('profile-review');
            } else if (profileFlowMode === 'review-edit') {
              setScreen('profile-review');
            } else {
              setScreen('home');
            }
          }}
          onCompleteLater={(nextBank) => {
            updateProfile({ ...profile, faceBank: nextBank });
            setScreen('home');
          }}
          onBack={() =>
            setScreen(
              profileFlowMode === 'settings-edit'
                ? 'settings'
                : profileFlowMode === 'review-edit'
                ? 'profile-review'
                : 'home'
            )
          }
        />
      );

    case 'profile-review':
      return (
        <ProfileReviewScreen
          profile={profile}
          onEditSection={(sec, profileSection) => {
            setProfileFlowMode('review-edit');
            setProfileInitialSection(profileSection ?? 'personal');
            setScreen(sec);
          }}
          onSaveProfileFinal={() => {
            updateProfile({
              ...profile,
              profileCompletedAt: new Date().toISOString(),
            });
          }}
          onSaveLater={() => setScreen('home')}
          onEnterImme={() => setScreen('home')}
          onBack={() => setScreen('facebank')}
        />
      );

    case 'home':
      return (
        <HomeScreen
          profile={profile}
          activities={activities}
          onNavigate={(target) => {
            if (target === 'settings') {
              setProfileFlowMode('settings-edit');
            } else if (target === 'facebank') {
              setProfileFlowMode('settings-edit');
            } else if (target === 'elements-overview') {
              setDraft(createEmptyActivityDraft());
              setActivitySubFlow('explore-elements');
            }
            setScreen(target);
          }}
          onLogActivity={startNewActivity}
          onViewActivity={(id) => {
            setSelectedActivityId(id);
            setScreen('activity-details');
          }}
          onResumeDraft={(id) => handleOpenExistingForEdit(id)}
        />
      );

    case 'activity-description':
      return (
        <ActivityDescriptionScreen
          initialName={draft.name || ''}
          initialDescription={draft.description}
          onContinue={handleDescriptionContinue}
          onBack={() =>
            setScreen(activitySubFlow === 'review-edit' ? 'activity-review' : 'home')
          }
        />
      );

    case 'activity-clarification':
      return (
        <ActivityClarificationScreen
          name={draft.name}
          description={draft.description}
          question={clarificationMeta.question}
          options={clarificationMeta.options}
          initialRole={draft.clarification?.role}
          initialContext={draft.clarification?.additionalContext}
          onContinue={handleClarificationContinue}
          onChooseManually={() => {
            setManualCoinMode(true);
            setScreen('activity-coin');
          }}
          onBack={() => setScreen('activity-description')}
        />
      );

    case 'activity-coin':
      return (
        <CoinZoneScreen
          selectedZone={draft.developmentalZone}
          suggestedZone={draft.aiSuggestedZone}
          aiExplanation={draft.aiExplanation}
          startInManualMode={manualCoinMode}
          onConfirmZone={(zoneId: DZId) => {
            setDraft((prev) => ({ ...prev, developmentalZone: zoneId }));
            if (activitySubFlow === 'review-edit') {
              setScreen('activity-review');
            } else {
              setScreen('activity-time');
            }
          }}
          onBack={() =>
            setScreen(
              activitySubFlow === 'review-edit'
                ? 'activity-review'
                : 'activity-description'
            )
          }
        />
      );

    case 'activity-time':
      return (
        <ActivityTimeScreen
          draft={draft}
          onUpdate={(partial) => setDraft((prev) => ({ ...prev, ...partial }))}
          onContinue={() => {
            if (activitySubFlow === 'review-edit') {
              setScreen('activity-review');
            } else if (draft.isSleep) {
              // Special Sleep Rule: confirm DZ 1, assign Sleep in CMS 3, skip People/Env/CMS 1,2,4,5,6 -> Review
              setDraft((prev) => ({
                ...prev,
                developmentalZone: 1,
                cms3: 'Sleep',
                peopleMode: null,
                people: [],
                environment: { placeName: '', type: null, surroundings: '' },
                cms1: [],
                cms2: { childlike: 0, teenlike: 0, adultlike: 0, touched: false },
                cms4: { selected: [], unanswered: true },
                cms5: { happy: null, sad: null, scared: null, angry: null },
                cms6: [],
                contributions: { i: null, m: null },
              }));
              setScreen('activity-review');
            } else {
              setScreen('activity-people');
            }
          }}
          onBack={() =>
            setScreen(
              activitySubFlow === 'review-edit'
                ? 'activity-review'
                : 'activity-coin'
            )
          }
        />
      );

    case 'activity-people':
      return (
        <ActivityPeopleScreen
          peopleMode={draft.peopleMode}
          people={draft.people}
          onChange={(mode, people) =>
            setDraft((prev) => ({ ...prev, peopleMode: mode, people }))
          }
          onContinue={() =>
            setScreen(
              activitySubFlow === 'review-edit'
                ? 'activity-review'
                : 'activity-environment'
            )
          }
          onBack={() =>
            setScreen(
              activitySubFlow === 'review-edit'
                ? 'activity-review'
                : 'activity-time'
            )
          }
        />
      );

    case 'activity-environment':
      return (
        <ActivityEnvironmentScreen
          environment={draft.environment}
          onChange={(env) => setDraft((prev) => ({ ...prev, environment: env }))}
          onContinue={() =>
            setScreen(
              activitySubFlow === 'review-edit'
                ? 'activity-review'
                : 'elements-overview'
            )
          }
          onBack={() =>
            setScreen(
              activitySubFlow === 'review-edit'
                ? 'activity-review'
                : 'activity-people'
            )
          }
        />
      );

    case 'elements-overview':
      return (
        <ElementsOverviewScreen
          draft={draft}
          isGuidedActivityFlow={activitySubFlow !== 'explore-elements'}
          onOpenGroup={(target) => setScreen(target)}
          onStartGuidedFlow={() => setScreen('cms-1')}
          onReviewActivity={() => {
            const missingIM =
              !draft.isSleep &&
              (draft.contributions?.i == null || draft.contributions?.m == null);
            setScreen(missingIM ? 'activity-contributions' : 'activity-review');
          }}
          onBack={() => {
            if (activitySubFlow === 'explore-elements') {
              setScreen('home');
            } else if (activitySubFlow === 'review-edit') {
              setScreen('activity-review');
            } else {
              setScreen('activity-environment');
            }
          }}
        />
      );

    case 'cms-1':
      return (
        <Cms1Screen
          selected={draft.cms1}
          onChange={(cms1) => setDraft((prev) => ({ ...prev, cms1 }))}
          continueLabel={
            activitySubFlow === 'review-edit'
              ? t.weighingScale.saveAndReturn
              : t.cms1.continueToSize
          }
          onContinue={() =>
            setScreen(
              activitySubFlow === 'review-edit' ? 'activity-review' : 'cms-2'
            )
          }
          onBack={() => setScreen('elements-overview')}
        />
      );

    case 'cms-2':
      return (
        <Cms2Screen
          value={draft.cms2}
          onChange={(cms2) => setDraft((prev) => ({ ...prev, cms2 }))}
          continueLabel={
            activitySubFlow === 'review-edit'
              ? t.weighingScale.saveAndReturn
              : t.cms2.continueToTime
          }
          onContinue={() =>
            setScreen(
              activitySubFlow === 'review-edit' ? 'activity-review' : 'cms-3'
            )
          }
          onBack={() =>
            setScreen(
              activitySubFlow === 'review-edit' ? 'activity-review' : 'cms-1'
            )
          }
        />
      );

    case 'cms-3':
      return (
        <Cms3Screen
          selected={draft.cms3}
          durationMinutes={draft.durationMinutes}
          onSelect={(cat) => setDraft((prev) => ({ ...prev, cms3: cat }))}
          continueLabel={
            activitySubFlow === 'review-edit'
              ? t.weighingScale.saveAndReturn
              : t.cms3.continueToSenses
          }
          onContinue={(chosen) => {
            if (chosen === 'Sleep') {
              // Enforce Special Sleep Rule
              setDraft((prev) => ({
                ...prev,
                isSleep: true,
                developmentalZone: 1,
                cms3: 'Sleep',
                peopleMode: null,
                people: [],
                environment: { placeName: '', type: null, surroundings: '' },
                cms1: [],
                cms2: { childlike: 0, teenlike: 0, adultlike: 0, touched: false },
                cms4: { selected: [], unanswered: true },
                cms5: { happy: null, sad: null, scared: null, angry: null },
                cms6: [],
                contributions: { i: null, m: null },
              }));
              setScreen('activity-review');
            } else {
              setDraft((prev) => ({ ...prev, isSleep: false, cms3: chosen }));
              setScreen(
                activitySubFlow === 'review-edit' ? 'activity-review' : 'cms-4'
              );
            }
          }}
          onBack={() =>
            setScreen(
              activitySubFlow === 'review-edit' ? 'activity-review' : 'cms-2'
            )
          }
        />
      );

    case 'cms-4':
      return (
        <Cms4Screen
          value={draft.cms4}
          onChange={(cms4) => setDraft((prev) => ({ ...prev, cms4 }))}
          continueLabel={
            activitySubFlow === 'review-edit'
              ? t.weighingScale.saveAndReturn
              : t.cms4.continueToFace
          }
          onContinue={() =>
            setScreen(
              activitySubFlow === 'review-edit' ? 'activity-review' : 'cms-5'
            )
          }
          onBack={() =>
            setScreen(
              activitySubFlow === 'review-edit' ? 'activity-review' : 'cms-3'
            )
          }
        />
      );

    case 'cms-5':
      return (
        <Cms5Screen
          faceBank={profile.faceBank}
          ratings={draft.cms5}
          onChange={(cms5) => setDraft((prev) => ({ ...prev, cms5 }))}
          continueLabel={
            activitySubFlow === 'review-edit'
              ? t.weighingScale.saveAndReturn
              : t.cms5.continueToSpectrum
          }
          onContinue={() =>
            setScreen(
              activitySubFlow === 'review-edit' ? 'activity-review' : 'cms-6'
            )
          }
          onBack={() =>
            setScreen(
              activitySubFlow === 'review-edit' ? 'activity-review' : 'cms-4'
            )
          }
        />
      );

    case 'cms-6':
      return (
        <Cms6Screen
          selected={draft.cms6}
          spectrumValue={draft.cms6Spectrum}
          onChange={(cms6, cms6Spectrum) =>
            setDraft((prev) => ({ ...prev, cms6, cms6Spectrum }))
          }
          continueLabel={
            activitySubFlow === 'explore-elements'
              ? t.cms6.doneExploring
              : activitySubFlow === 'review-edit'
              ? t.weighingScale.saveAndReturn
              : t.cms6.continueToFinal
          }
          onContinue={() => {
            if (activitySubFlow === 'explore-elements') {
              setScreen('home');
            } else if (activitySubFlow === 'review-edit') {
              setScreen('activity-review');
            } else {
              setScreen('activity-contributions');
            }
          }}
          onBack={() =>
            setScreen(
              activitySubFlow === 'review-edit' ? 'activity-review' : 'cms-5'
            )
          }
        />
      );

    case 'activity-contributions':
      return (
        <IntellectualMentalScreen
          value={draft.contributions ?? { i: null, m: null }}
          onChange={(contributions) =>
            setDraft((prev) => ({ ...prev, contributions }))
          }
          continueLabel={
            activitySubFlow === 'review-edit'
              ? t.weighingScale.saveAndReturn
              : t.weighingScale.reviewAndSave
          }
          onContinue={() => setScreen('activity-review')}
          onBack={() =>
            setScreen(
              activitySubFlow === 'review-edit' ? 'activity-review' : 'cms-6'
            )
          }
        />
      );

    case 'activity-review':
      return (
        <ActivityReviewScreen
          draft={draft}
          faceBank={profile.faceBank}
          onUpdateNotes={(notes) => setDraft((prev) => ({ ...prev, notes }))}
          onEditSection={(sec) => {
            setActivitySubFlow('review-edit');
            setScreen(sec);
          }}
          onSaveActivity={() => persistDraftAs('saved')}
          onSaveDraft={() => persistDraftAs('draft')}
          onDoneNavigate={(target) => {
            setActivitySubFlow('guided');
            setScreen(target);
          }}
          onBack={() =>
            setScreen(draft.isSleep ? 'activity-time' : 'activity-contributions')
          }
        />
      );

    case 'intelligence':
      return (
        <ActivityIntelligenceScreen
          activities={activities}
          onNavigate={(target) => {
            if (target === 'settings') setProfileFlowMode('settings-edit');
            setScreen(target);
          }}
          onLogActivity={startNewActivity}
        />
      );

    case 'history':
      return (
        <ActivityHistoryScreen
          activities={activities}
          onNavigate={(target) => {
            if (target === 'settings') setProfileFlowMode('settings-edit');
            setScreen(target);
          }}
          onLogActivity={startNewActivity}
          onViewActivity={(id) => {
            setSelectedActivityId(id);
            setScreen('activity-details');
          }}
          onEditActivity={handleOpenExistingForEdit}
          onDeleteActivity={handleDeleteActivity}
        />
      );

    case 'activity-details': {
      const target = activities.find((a) => a.id === selectedActivityId);
      if (!target) {
        return (
          <ActivityHistoryScreen
            activities={activities}
            onNavigate={(s) => setScreen(s)}
            onLogActivity={startNewActivity}
            onViewActivity={(id) => {
              setSelectedActivityId(id);
              setScreen('activity-details');
            }}
            onEditActivity={handleOpenExistingForEdit}
            onDeleteActivity={handleDeleteActivity}
          />
        );
      }
      return (
        <ActivityDetailsScreen
          activity={target}
          faceBank={profile.faceBank}
          onEdit={() => handleOpenExistingForEdit(target.id)}
          onDelete={() => {
            handleDeleteActivity(target.id);
            setScreen('history');
          }}
          onBack={() => setScreen('history')}
        />
      );
    }

    case 'settings':
      return (
        <SettingsScreen
          profile={profile}
          onNavigate={(target) => {
            if (
              target === 'profile' ||
              target === 'gender' ||
              target === 'disability' ||
              target === 'facebank'
            ) {
              setProfileFlowMode('settings-edit');
              setProfileInitialSection('personal');
            }
            setScreen(target);
          }}
          onEditLanguage={() => {
            setProfileFlowMode('settings-edit');
            setProfileInitialSection('language');
            setScreen('profile');
          }}
          onUpdateTheme={(themeId) => {
            setSelectedTheme(themeId);
            saveTheme(themeId);
            updateProfile({ ...profile, theme: themeId });
          }}
          onLogActivity={startNewActivity}
          onResetDemoData={() => {
            const activeLang = selectedLanguage ?? 'english';
            const demo = resetToDemoData(activeLang);
            setProfile(demo.profile);
            setSelectedLanguage(activeLang);
            setSelectedTheme(demo.profile.theme ?? DEFAULT_THEME);
            setActivities(demo.activities);
            setHasStoredProfile(true);
          }}
          onResetAllData={() => {
            clearAllSimulationData();
            setProfile(createBlankProfile());
            setActivities([]);
            setHasStoredProfile(false);
            setSelectedLanguage(null);
            setSelectedTheme(DEFAULT_THEME);
            setScreen('language');
          }}
          onSignOut={() => {
            saveSession(null);
            setScreen('welcome');
          }}
        />
      );
  }
}

export default App;
