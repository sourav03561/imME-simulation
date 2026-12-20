import React, { useMemo, useState } from 'react';
import {
  Plus,
  Layers,
  Smile,
  Activity,
  Clock,
  Sparkles,
  FileEdit,
} from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { BottomNavigation } from '../components/BottomNavigation';
import { ImmeLogo } from '../components/ImmeLogo';
import { ProfileAvatar } from '../components/ProfileAvatar';
import { FilterSelector } from '../components/FilterSelector';
import { DonutChart } from '../components/DonutChart';
import { ActivityCard } from '../components/ActivityCard';
import { EmptyState } from '../components/EmptyState';
import {
  ActivityRecord,
  ScreenId,
  TimePeriodFilter,
  UserProfile,
} from '../types/imme';
import {
  DEVELOPMENTAL_ZONES,
  TIME_CATEGORY_COLORS,
} from '../data/constants';
import { computeAnalytics, filterActivitiesByPeriod } from '../utils/analytics';
import { formatDuration } from '../utils/timeUtils';
import { formatTemplate, useI18n } from '../i18n/I18nContext';

interface HomeScreenProps {
  profile: UserProfile;
  activities: ActivityRecord[];
  onNavigate: (screen: ScreenId) => void;
  onLogActivity: () => void;
  onViewActivity: (id: string) => void;
  onResumeDraft: (id: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  profile,
  activities,
  onNavigate,
  onLogActivity,
  onViewActivity,
  onResumeDraft,
}) => {
  const { t, language, locale } = useI18n();
  const [period, setPeriod] = useState<TimePeriodFilter>('Today');

  const todayFormatted = new Date().toLocaleDateString(locale, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  const filtered = useMemo(
    () => filterActivitiesByPeriod(activities, period),
    [activities, period]
  );

  const summary = useMemo(() => computeAnalytics(filtered), [filtered]);

  const recentSaved = useMemo(
    () =>
      [...activities]
        .filter((a) => a.status === 'saved')
        .sort((a, b) =>
          `${b.date}T${b.startTime}`.localeCompare(`${a.date}T${a.startTime}`)
        )
        .slice(0, 4),
    [activities]
  );

  const drafts = useMemo(
    () => activities.filter((a) => a.status === 'draft'),
    [activities]
  );

  const periodLabels: Record<'Today' | 'Week' | 'Month' | 'Year', string> = {
    Today: t.common.today,
    Week: t.common.week,
    Month: t.common.month,
    Year: t.common.year,
  };
  const periodLabel = periodLabels[period as 'Today' | 'Week' | 'Month' | 'Year'] ?? period;

  const donutSegments = [
    { label: t.cms3.items.Play.label, value: summary.timeBreakdown.Play, color: TIME_CATEGORY_COLORS.Play },
    { label: t.cms3.items.Work.label, value: summary.timeBreakdown.Work, color: TIME_CATEGORY_COLORS.Work },
    { label: t.cms3.items.Rest.label, value: summary.timeBreakdown.Rest, color: TIME_CATEGORY_COLORS.Rest },
    { label: t.cms3.items.Sleep.label, value: summary.timeBreakdown.Sleep, color: TIME_CATEGORY_COLORS.Sleep },
  ];

  const activeCoinZones = summary.coinBreakdown.filter((z) => z.count > 0);
  const maxZoneMinutes = Math.max(1, ...activeCoinZones.map((z) => z.minutes));

  return (
    <MobileScreenContainer
      bottomNav={
        <BottomNavigation
          currentScreen="home"
          onNavigate={onNavigate}
          onLogActivity={onLogActivity}
        />
      }
    >
      <div className="pt-3 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <ImmeLogo size="sm" />
            <h1 className="text-[24px] font-bold text-imme-text mt-2 leading-tight">
              {t.home.hello}
              {profile.firstName ? `, ${profile.firstName}` : ''}
            </h1>
            <p className="text-[12px] text-imme-text2 mt-0.5">{todayFormatted}</p>
          </div>
          <ProfileAvatar
            photoDataUrl={profile.photoDataUrl}
            firstName={profile.firstName}
            lastName={profile.lastName}
            size="md"
            onClick={() => onNavigate('settings')}
          />
        </div>

        {/* Primary Action Card */}
        <div className="relative overflow-hidden rounded-[20px] p-5 bg-gradient-to-br from-imme-card via-imme-secondary to-imme-card border border-imme-accent/40 shadow-[0_0_28px_rgb(var(--imme-accent)/0.12)]">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-imme-accent">
              {t.brand.taglineRecognize} → {t.brand.taglineAddress} → {t.brand.taglineMaintain}
            </span>
            {profile.isDemo && (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-imme-accent/15 text-imme-accent">
                {t.home.demoBadge}
              </span>
            )}
          </div>
          <h2 className="text-[22px] font-bold text-imme-text leading-snug">
            {t.home.whatDidIDo}
          </h2>
          <p className="text-[13px] text-imme-text2 mt-1">
            {t.home.promptDesc}
          </p>
          <button
            type="button"
            onClick={onLogActivity}
            className="mt-4 w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgb(var(--imme-accent)/0.3)] active:scale-[0.98] transition"
          >
            <Plus className="w-5 h-5 stroke-[2.5]" />
            {t.home.logActivity}
          </button>
        </div>

        {/* Resume Draft Banner if any */}
        {drafts.length > 0 && (
          <button
            type="button"
            onClick={() => onResumeDraft(drafts[0].id)}
            className="w-full p-3.5 rounded-[14px] bg-imme-elevated/70 border border-[#F0C85D]/40 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <FileEdit className="w-4 h-4 text-[#F0C85D] shrink-0" />
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-imme-text truncate">
                  {formatTemplate(t.home.resumeDraft, { count: drafts.length })}
                </p>
                <p className="text-[11px] text-imme-text2 truncate">
                  {drafts[0].description || t.home.untitledDraft}
                </p>
              </div>
            </div>
            <span className="text-[12px] font-semibold text-[#F0C85D] shrink-0">
              {t.common.open}
            </span>
          </button>
        )}

        {/* Time Period Selector */}
        <FilterSelector
          options={[
            { value: 'Today', label: t.common.today },
            { value: 'Week', label: t.common.week },
            { value: 'Month', label: t.common.month },
            { value: 'Year', label: t.common.year },
          ]}
          selected={period}
          onChange={setPeriod}
        />

        {/* Activity Overview Metrics */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-imme-card border border-imme-border rounded-[16px] p-3.5">
            <span className="text-[11px] text-imme-text2">{t.home.totalRecordedTime}</span>
            <p className="text-[22px] font-bold text-imme-text mt-1 tabular-nums">
              {formatDuration(summary.totalMinutes, language)}
            </p>
          </div>
          <div className="bg-imme-card border border-imme-border rounded-[16px] p-3.5">
            <span className="text-[11px] text-imme-text2">{t.home.recordedActivities}</span>
            <p className="text-[22px] font-bold text-imme-accent mt-1 tabular-nums">
              {summary.activityCount}
            </p>
          </div>
          <div className="bg-imme-card border border-imme-border rounded-[16px] p-3.5">
            <span className="text-[11px] text-imme-text2">{t.home.wakingActivityTime}</span>
            <p className="text-[20px] font-bold text-imme-text mt-1 tabular-nums">
              {formatDuration(summary.wakingMinutes, language)}
            </p>
          </div>
          <div className="bg-imme-card border border-imme-border rounded-[16px] p-3.5">
            <span className="text-[11px] text-imme-text2">{t.home.recordedSleepTime}</span>
            <p className="text-[20px] font-bold text-[#9B85CC] mt-1 tabular-nums">
              {formatDuration(summary.sleepMinutes, language)}
            </p>
          </div>
        </div>

        {/* Time Distribution Card */}
        <div className="bg-imme-card border border-imme-border rounded-[16px] p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[16px] font-semibold text-imme-text">
              {t.home.timeDistribution}
            </h3>
            <span className="text-[11px] text-imme-text2">{periodLabel}</span>
          </div>
          <DonutChart segments={donutSegments} centerLabel={periodLabel} />
        </div>

        {/* C.O.I.N. Distribution Card (Sleep Excluded) */}
        <div className="bg-imme-card border border-imme-border rounded-[16px] p-4">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-[16px] font-semibold text-imme-text">
              {t.home.coinDistribution}
            </h3>
            <span className="text-[11px] text-imme-accent">{t.home.wakingOnly}</span>
          </div>
          <p className="text-[12px] text-imme-text2 mb-3.5">
            {t.home.coinSub}
          </p>

          {activeCoinZones.length === 0 ? (
            <p className="text-[13px] text-imme-muted py-3 text-center">
              {t.home.noWaking}
            </p>
          ) : (
            <div className="space-y-2.5">
              {activeCoinZones.map((item) => {
                const meta = DEVELOPMENTAL_ZONES.find((z) => z.id === item.zoneId)!;
                const zName = t.coin.zones[meta.id]?.name ?? meta.name;
                const pct = Math.round((item.minutes / maxZoneMinutes) * 100);
                return (
                  <div key={item.zoneId}>
                    <div className="flex items-center justify-between text-[12px] mb-1">
                      <span className="text-imme-text font-medium truncate pr-2">
                        {t.coin.wheelPrefix} {meta.id} · {zName}
                      </span>
                      <span className="text-imme-text2 shrink-0 tabular-nums">
                        {item.count}× · {formatDuration(item.minutes, language)}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-imme-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: meta.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Access */}
        <div>
          <h3 className="text-[16px] font-semibold text-imme-text mb-2.5">
            {t.home.quickAccess}
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('elements-overview')}
              className="p-3.5 rounded-[14px] bg-imme-card border border-imme-border hover:border-imme-accent/50 flex items-center gap-2.5 text-left transition"
            >
              <Layers className="w-5 h-5 text-imme-accent shrink-0" />
              <div>
                <p className="text-[13px] font-semibold text-imme-text">{t.home.myElements}</p>
                <p className="text-[11px] text-imme-text2">{t.home.myElementsSub}</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('facebank')}
              className="p-3.5 rounded-[14px] bg-imme-card border border-imme-border hover:border-[#F0C85D]/50 flex items-center gap-2.5 text-left transition"
            >
              <Smile className="w-5 h-5 text-[#F0C85D] shrink-0" />
              <div>
                <p className="text-[13px] font-semibold text-imme-text">{t.home.myFaceBank}</p>
                <p className="text-[11px] text-imme-text2">{t.home.myFaceBankSub}</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('intelligence')}
              className="p-3.5 rounded-[14px] bg-imme-card border border-imme-border hover:border-imme-accent2/50 flex items-center gap-2.5 text-left transition"
            >
              <Activity className="w-5 h-5 text-imme-accent2 shrink-0" />
              <div>
                <p className="text-[13px] font-semibold text-imme-text">{t.nav.intelligence}</p>
                <p className="text-[11px] text-imme-text2">{t.home.intelligenceSub}</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="p-3.5 rounded-[14px] bg-imme-card border border-imme-border hover:border-[#80B9E9]/50 flex items-center gap-2.5 text-left transition"
            >
              <Clock className="w-5 h-5 text-[#80B9E9] shrink-0" />
              <div>
                <p className="text-[13px] font-semibold text-imme-text">{t.home.activityHistory}</p>
                <p className="text-[11px] text-imme-text2">
                  {activities.filter((a) => a.status === 'saved').length} {t.common.records}
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Activities */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-[16px] font-semibold text-imme-text">
              {t.home.recentActivities}
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="text-[12px] font-medium text-imme-accent"
            >
              {t.home.viewAll}
            </button>
          </div>

          {recentSaved.length === 0 ? (
            <EmptyState
              title={t.home.emptyTitle}
              description={t.home.emptyDesc}
              actionLabel={t.home.logActivityBtn}
              onAction={onLogActivity}
              icon={<Sparkles className="w-5 h-5" />}
            />
          ) : (
            <div className="space-y-3">
              {recentSaved.map((act) => (
                <ActivityCard
                  key={act.id}
                  activity={act}
                  onClick={() => onViewActivity(act.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </MobileScreenContainer>
  );
};
