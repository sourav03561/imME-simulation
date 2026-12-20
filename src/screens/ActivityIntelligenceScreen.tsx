import React, { useMemo, useState } from 'react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { BottomNavigation } from '../components/BottomNavigation';
import { FilterSelector } from '../components/FilterSelector';
import { SelectSheet } from '../components/SelectSheet';
import { DonutChart } from '../components/DonutChart';
import { CoinWheel } from '../components/CoinWheel';
import { BarChart } from '../components/BarChart';
import { LineChart } from '../components/LineChart';
import { MirrorComparisonBar } from '../components/MirrorComparisonBar';
import { EmptyState } from '../components/EmptyState';
import {
  DEVELOPMENTAL_ZONES,
  DZ_MAP,
  TIME_CATEGORY_COLORS,
} from '../data/constants';
import {
  ActivityRecord,
  DZId,
  ScreenId,
  TimePeriodFilter,
} from '../types/imme';
import { computeAnalytics, filterActivitiesByPeriod } from '../utils/analytics';
import {
  formatDuration,
  formatReadableDate,
  formatTime12h,
  getOffsetDateStr,
  getTodayDateStr,
} from '../utils/timeUtils';
import { formatTemplate, useI18n } from '../i18n/I18nContext';
import { getReadableAccent, useTheme } from '../data/themes';

interface ActivityIntelligenceScreenProps {
  activities: ActivityRecord[];
  onNavigate: (screen: ScreenId) => void;
  onLogActivity: () => void;
}

export const ActivityIntelligenceScreen: React.FC<ActivityIntelligenceScreenProps> = ({
  activities,
  onNavigate,
  onLogActivity,
}) => {
  const { t, language } = useI18n();
  const { isLight } = useTheme();
  const [period, setPeriod] = useState<TimePeriodFilter>('Week');
  const [customStart, setCustomStart] = useState(getOffsetDateStr(-14));
  const [customEnd, setCustomEnd] = useState(getTodayDateStr());
  const [zoneFilter, setZoneFilter] = useState<DZId | 'all'>('all');

  const filtered = useMemo(
    () =>
      filterActivitiesByPeriod(
        activities,
        period,
        customStart,
        customEnd,
        zoneFilter
      ),
    [activities, period, customStart, customEnd, zoneFilter]
  );

  const stats = useMemo(() => computeAnalytics(filtered), [filtered]);

  const zoneCountsMap = useMemo(() => {
    const rec: Record<number, number> = {};
    for (const c of stats.coinBreakdown) {
      rec[c.zoneId] = c.count;
    }
    return rec;
  }, [stats.coinBreakdown]);

  const periodLabels: Record<TimePeriodFilter, string> = {
    Today: t.common.today,
    Week: t.common.week,
    Month: t.common.month,
    Year: t.common.year,
    Custom: t.common.custom,
  };
  const activePeriodLabel = periodLabels[period];

  return (
    <MobileScreenContainer
      bottomNav={
        <BottomNavigation
          currentScreen="intelligence"
          onNavigate={onNavigate}
          onLogActivity={onLogActivity}
        />
      }
    >
      <div className="pt-4 space-y-5">
        <div>
          <h1 className="text-[24px] font-bold text-imme-text">
            {t.intelligence.title}
          </h1>
          <p className="text-[13px] text-imme-text2 mt-1">
            {t.intelligence.subtitle}
          </p>
        </div>

        {/* The Objective */}
        <div className="bg-imme-secondary border border-imme-accent/30 rounded-[14px] p-3.5 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-imme-accent">
            {t.brand.objectiveLabel}
          </p>
          <p className="text-[12.5px] text-imme-text leading-relaxed">
            {t.brand.objectiveText}
          </p>
        </div>

        {/* Date Period Filters */}
        <FilterSelector
          options={[
            { value: 'Today', label: t.common.today },
            { value: 'Week', label: t.common.week },
            { value: 'Month', label: t.common.month },
            { value: 'Year', label: t.common.year },
            { value: 'Custom', label: t.common.custom },
          ]}
          selected={period}
          onChange={setPeriod}
        />

        {period === 'Custom' && (
          <div className="grid grid-cols-2 gap-2.5 bg-imme-card border border-imme-border rounded-[14px] p-3">
            <div>
              <label className="block text-[11px] text-imme-text2 mb-1">
                {t.intelligence.from}
              </label>
              <input
                type="date"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                className="w-full h-10 px-2.5 rounded-[10px] bg-imme-secondary border border-imme-border text-[12px] text-imme-text"
              />
            </div>
            <div>
              <label className="block text-[11px] text-imme-text2 mb-1">
                {t.intelligence.to}
              </label>
              <input
                type="date"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                className="w-full h-10 px-2.5 rounded-[10px] bg-imme-secondary border border-imme-border text-[12px] text-imme-text"
              />
            </div>
          </div>
        )}

        {/* Developmental Zone Filter */}
        <div className="flex items-center gap-2.5 min-w-0">
          <label
            htmlFor="intel-dz-filter"
            className="text-[12px] font-medium text-imme-text2 shrink-0"
          >
            {t.intelligence.zoneFilterLabel}
          </label>
          <div className="flex-1 min-w-0">
            <SelectSheet
              id="intel-dz-filter"
              title={t.intelligence.filterTitle}
              value={String(zoneFilter)}
              onChange={(val) =>
                setZoneFilter(val === 'all' ? 'all' : (Number(val) as DZId))
              }
              options={[
                { value: 'all', label: t.intelligence.allZones },
                ...DEVELOPMENTAL_ZONES.map((z) => {
                  const zName = t.coin.zones[z.id]?.name ?? z.name;
                  return {
                    value: String(z.id),
                    label: z.pending
                      ? `${t.coin.wheelPrefix} ${z.id} — ${zName} ${t.intelligence.lockedSuffix}`
                      : `${t.coin.wheelPrefix} ${z.id} — ${zName}`,
                    color: z.color,
                    locked: Boolean(z.pending),
                  };
                }),
              ]}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title={t.intelligence.emptyTitle}
            description={t.intelligence.emptyDesc}
            actionLabel={t.home.logActivityBtn}
            onAction={onLogActivity}
          />
        ) : (
          <>
            {/* Analysis 1 — Time Distribution */}
            <section className="bg-imme-card border border-imme-border rounded-[16px] p-4">
              <h2 className="text-[16px] font-semibold text-imme-text mb-1">
                {t.intelligence.s1Title}
              </h2>
              <p className="text-[12px] text-imme-text2 mb-4">
                {t.intelligence.s1Desc}
              </p>
              <DonutChart
                segments={[
                  { label: t.cms3.items.Play.label, value: stats.timeBreakdown.Play, color: TIME_CATEGORY_COLORS.Play },
                  { label: t.cms3.items.Work.label, value: stats.timeBreakdown.Work, color: TIME_CATEGORY_COLORS.Work },
                  { label: t.cms3.items.Rest.label, value: stats.timeBreakdown.Rest, color: TIME_CATEGORY_COLORS.Rest },
                  { label: t.cms3.items.Sleep.label, value: stats.timeBreakdown.Sleep, color: TIME_CATEGORY_COLORS.Sleep },
                ]}
                centerLabel={activePeriodLabel}
              />
            </section>

            {/* Analysis 2 — C.O.I.N. */}
            <section className="bg-imme-card border border-imme-border rounded-[16px] p-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-[16px] font-semibold text-imme-text">
                    {t.intelligence.s2Title}
                  </h2>
                  <span className="text-[11px] text-imme-accent">{t.intelligence.sleepExcluded}</span>
                </div>
                <p className="text-[12px] text-imme-text2 mt-0.5">
                  {t.intelligence.s2Desc}
                </p>
              </div>

              <CoinWheel
                zoneCounts={zoneCountsMap}
                size={235}
                centerTitle={`${stats.wakingActivities.length}`}
                centerSubtitle={t.intelligence.wakingActs}
              />

              <div className="space-y-2 pt-1">
                {stats.coinBreakdown
                  .filter((z) => z.count > 0)
                  .map((item) => {
                    const meta = DEVELOPMENTAL_ZONES.find((z) => z.id === item.zoneId)!;
                    const zName = t.coin.zones[meta.id]?.name ?? meta.name;
                    const pct =
                      stats.wakingMinutes > 0
                        ? Math.round((item.minutes / stats.wakingMinutes) * 100)
                        : 0;
                    return (
                      <div
                        key={item.zoneId}
                        className="flex items-center justify-between text-[12px] py-1.5 border-b border-imme-border/50 last:border-0"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: meta.color }}
                          />
                          <span className="text-imme-text truncate">
                            {t.coin.wheelPrefix} {meta.id} · {zName}
                          </span>
                        </div>
                        <span className="text-imme-text2 shrink-0 tabular-nums ml-2">
                          {item.count}× · {formatDuration(item.minutes, language)} ({pct}%)
                        </span>
                      </div>
                    );
                  })}
              </div>
            </section>

            {/* Analysis 3 — Brain · Mind · Body */}
            <section className="bg-imme-card border border-imme-border rounded-[16px] p-4">
              <h2 className="text-[16px] font-semibold text-imme-text mb-1">
                {t.intelligence.s3Title}
              </h2>
              <p className="text-[12px] text-imme-text2 mb-3.5">
                {t.intelligence.s3Desc}
              </p>
              <BarChart
                data={[
                  {
                    label: t.cms1.items.Brain.label,
                    value: stats.bmbCounts.Brain,
                    displayValue: `${stats.bmbCounts.Brain} ${t.common.activities}`,
                    color: '#B6A0E5',
                  },
                  {
                    label: t.cms1.items.Mind.label,
                    value: stats.bmbCounts.Mind,
                    displayValue: `${stats.bmbCounts.Mind} ${t.common.activities}`,
                    color: 'rgb(var(--imme-accent2))',
                  },
                  {
                    label: t.cms1.items.Body.label,
                    value: stats.bmbCounts.Body,
                    displayValue: `${stats.bmbCounts.Body} ${t.common.activities}`,
                    color: '#F0C85D',
                  },
                ]}
                maxValue={Math.max(1, stats.wakingActivities.length)}
              />
            </section>

            {/* Analysis 4 — Childlike · Teenlike · Adultlike */}
            <section className="bg-imme-card border border-imme-border rounded-[16px] p-4">
              <h2 className="text-[16px] font-semibold text-imme-text mb-1">
                {t.intelligence.s4Title}
              </h2>
              <p className="text-[12px] text-imme-text2 mb-3.5">
                {formatTemplate(t.intelligence.s4Desc, {
                  n: stats.ageExperienceAvg.sampleCount,
                })}
              </p>
              <BarChart
                data={[
                  {
                    label: t.cms2.items.Childlike.label,
                    value: stats.ageExperienceAvg.childlike,
                    displayValue: `${stats.ageExperienceAvg.childlike}%`,
                    color: '#F0C85D',
                  },
                  {
                    label: t.cms2.items.Teenlike.label,
                    value: stats.ageExperienceAvg.teenlike,
                    displayValue: `${stats.ageExperienceAvg.teenlike}%`,
                    color: '#D783A0',
                  },
                  {
                    label: t.cms2.items.Adultlike.label,
                    value: stats.ageExperienceAvg.adultlike,
                    displayValue: `${stats.ageExperienceAvg.adultlike}%`,
                    color: 'rgb(var(--imme-accent))',
                  },
                ]}
                maxValue={100}
              />
            </section>

            {/* Analysis 5 — Five Senses */}
            <section className="bg-imme-card border border-imme-border rounded-[16px] p-4">
              <h2 className="text-[16px] font-semibold text-imme-text mb-1">
                {t.intelligence.s5Title}
              </h2>
              <p className="text-[12px] text-imme-text2 mb-3.5">
                {t.intelligence.s5Desc}
              </p>
              <BarChart
                data={[
                  { label: t.cms4.items.Sound.label, value: stats.sensesCounts.Sound, displayValue: `${stats.sensesCounts.Sound}×`, color: 'rgb(var(--imme-accent))' },
                  { label: t.cms4.items.Scent.label, value: stats.sensesCounts.Scent, displayValue: `${stats.sensesCounts.Scent}×`, color: '#65A775' },
                  { label: t.cms4.items.Sight.label, value: stats.sensesCounts.Sight, displayValue: `${stats.sensesCounts.Sight}×`, color: '#80B9E9' },
                  { label: t.cms4.items.Taste.label, value: stats.sensesCounts.Taste, displayValue: `${stats.sensesCounts.Taste}×`, color: '#F0C85D' },
                  { label: t.cms4.items.Touch.label, value: stats.sensesCounts.Touch, displayValue: `${stats.sensesCounts.Touch}×`, color: '#D783A0' },
                ]}
                maxValue={Math.max(1, stats.wakingActivities.length)}
              />
            </section>

            {/* Analysis 6 — Emotional Experience */}
            <section className="bg-imme-card border border-imme-border rounded-[16px] p-4">
              <h2 className="text-[16px] font-semibold text-imme-text mb-1">
                {t.intelligence.s6Title}
              </h2>
              <p className="text-[12px] text-imme-text2 mb-3">
                {t.intelligence.s6Desc}
              </p>
              <LineChart series={stats.emotionSeries} />
            </section>

            {/* Analysis 7 — Awareness */}
            <section className="bg-imme-card border border-imme-border rounded-[16px] p-4">
              <h2 className="text-[16px] font-semibold text-imme-text mb-1">
                {t.intelligence.s7Title}
              </h2>
              <p className="text-[12px] text-imme-text2 mb-3.5">
                {t.intelligence.s7Desc}
              </p>
              <BarChart
                data={[
                  {
                    label: 'mindLESS',
                    value: stats.awarenessCounts.mindLESS,
                    displayValue: `${stats.awarenessCounts.mindLESS} ${t.common.activities}`,
                    color: 'rgb(var(--imme-text2))',
                  },
                  {
                    label: 'MINDfull',
                    value: stats.awarenessCounts.MINDfull,
                    displayValue: `${stats.awarenessCounts.MINDfull} ${t.common.activities}`,
                    color: 'rgb(var(--imme-accent2))',
                  },
                ]}
                maxValue={Math.max(1, stats.wakingActivities.length)}
              />
            </section>

            {/* Analysis 8 — People and Environment */}
            <section className="bg-imme-card border border-imme-border rounded-[16px] p-4 space-y-4">
              <div>
                <h2 className="text-[16px] font-semibold text-imme-text">
                  {t.intelligence.s8Title}
                </h2>
                <p className="text-[12px] text-imme-text2 mt-0.5">
                  {t.intelligence.s8Desc}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-[12px] bg-imme-secondary border border-imme-border">
                  <span className="text-[11px] text-imme-text2">{t.intelligence.alone}</span>
                  <p className="text-[20px] font-bold text-imme-text mt-0.5">
                    {stats.peopleStats.aloneCount}
                  </p>
                </div>
                <div className="p-3 rounded-[12px] bg-imme-secondary border border-imme-border">
                  <span className="text-[11px] text-imme-text2">{t.intelligence.withOthers}</span>
                  <p className="text-[20px] font-bold text-imme-accent mt-0.5">
                    {stats.peopleStats.withOthersCount}
                  </p>
                </div>
              </div>

              {stats.peopleStats.relationships.length > 0 && (
                <div>
                  <p className="text-[12px] font-medium text-imme-text2 mb-2">
                    {t.intelligence.frequentRelationships}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {stats.peopleStats.relationships.map((r) => (
                      <span
                        key={r.relationship}
                        className="px-2.5 py-1 rounded-[10px] bg-imme-secondary border border-imme-border text-[12px] text-imme-text"
                      >
                        {t.people.relationships[r.relationship]}:{' '}
                        <strong className="text-imme-accent">{r.count}</strong>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {stats.environmentStats.types.length > 0 && (
                <div>
                  <p className="text-[12px] font-medium text-imme-text2 mb-2">
                    {t.intelligence.frequentEnvironments}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {stats.environmentStats.types.map((envT) => (
                      <span
                        key={envT.type}
                        className="px-2.5 py-1 rounded-[10px] bg-imme-secondary border border-imme-border text-[12px] text-imme-text"
                      >
                        {t.environment.types[envT.type as keyof typeof t.environment.types] ?? envT.type}:{' '}
                        <strong className="text-imme-accent2">{envT.count}</strong>
                      </span>
                    ))}
                  </div>
                  <div className="space-y-1">
                    {stats.environmentStats.places.map((p) => (
                      <div
                        key={p.place}
                        className="flex items-center justify-between text-[12px] text-imme-text2"
                      >
                        <span className="truncate">{p.place}</span>
                        <span>{p.count}×</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Analysis 9 — Intellectual & Mental Weighing Scale (Side-by-Side) */}
            <section className="bg-imme-card border border-imme-border rounded-[16px] p-4 space-y-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-[16px] font-semibold text-imme-text">
                    {t.intelligence.s9Title}
                  </h2>
                  <span className="text-[11px] text-imme-accent whitespace-nowrap shrink-0 pt-0.5">
                    {t.intelligence.scaleBadge}
                  </span>
                </div>
                <p className="text-[12px] text-imme-text2 mt-0.5">
                  {formatTemplate(t.intelligence.s9Desc, {
                    n: stats.contributionsStats.sampleCount,
                  })}
                </p>
              </div>

              {stats.contributionsStats.sampleCount === 0 ? (
                <p className="text-[13px] text-imme-muted py-4 text-center">
                  {t.intelligence.s9Empty}
                </p>
              ) : (
                <>
                  {/* Side-by-Side Summary Cards */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-[12px] bg-imme-secondary border border-[#80B9E9]/35">
                      <span className="text-[11px] text-imme-text2 block">
                        {t.intelligence.iAvg}
                      </span>
                      <p
                        className="text-[22px] font-bold mt-0.5 tabular-nums"
                        style={{ color: getReadableAccent('#80B9E9', isLight) }}
                      >
                        {stats.contributionsStats.avgI}
                        <span className="text-[12px] text-imme-muted font-normal"> / 9</span>
                      </p>
                      <span className="text-[11px] text-imme-muted tabular-nums">
                        {stats.contributionsStats.totalI} {t.intelligence.pts} ({stats.contributionsStats.shareI}%)
                      </span>
                    </div>

                    <div className="p-3 rounded-[12px] bg-imme-secondary border border-imme-accent/35">
                      <span className="text-[11px] text-imme-text2 block">
                        {t.intelligence.mAvg}
                      </span>
                      <p className="text-[22px] font-bold text-imme-accent mt-0.5 tabular-nums">
                        {stats.contributionsStats.avgM}
                        <span className="text-[12px] text-imme-muted font-normal"> / 9</span>
                      </p>
                      <span className="text-[11px] text-imme-muted tabular-nums">
                        {stats.contributionsStats.totalM} {t.intelligence.pts} ({stats.contributionsStats.shareM}%)
                      </span>
                    </div>
                  </div>

                  {/* Center-Outward Average Mirror Bar */}
                  <div className="p-3 rounded-[12px] bg-imme-secondary border border-imme-border space-y-2">
                    <div className="flex items-center justify-between text-[11px] tabular-nums">
                      <span
                        className="font-semibold"
                        style={{ color: getReadableAccent('#80B9E9', isLight) }}
                      >
                        {t.intelligence.iAvgPrefix} {stats.contributionsStats.avgI}
                      </span>
                      <span className="text-imme-muted">{t.intelligence.sideBySideAvg}</span>
                      <span className="font-semibold text-imme-accent">
                        {t.intelligence.mAvgPrefix} {stats.contributionsStats.avgM}
                      </span>
                    </div>

                    <MirrorComparisonBar
                      leftValue={stats.contributionsStats.avgI}
                      rightValue={stats.contributionsStats.avgM}
                    />
                  </div>

                  {/* 0–9 Pattern Across Dates & Times */}
                  <div>
                    <p className="text-[12px] font-medium text-imme-text2 mb-2">
                      {t.intelligence.datesTimesPattern}
                    </p>
                    <LineChart
                      series={stats.contributionsStats.series}
                      lines={[
                        { key: 'i', label: t.review.iLabel, color: getReadableAccent('#80B9E9', isLight) },
                        { key: 'm', label: t.review.mLabel, color: 'rgb(var(--imme-accent))' },
                      ]}
                      emptyMessage={t.intelligence.s9Empty}
                    />
                  </div>

                  {/* Chronological Side-by-Side Comparison by Date & Time */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between text-[11px] text-imme-muted px-1">
                      <span
                        className="font-semibold"
                        style={{ color: getReadableAccent('#80B9E9', isLight) }}
                      >
                        ← i
                      </span>
                      <span>{t.intelligence.colCenterHeader}</span>
                      <span className="font-semibold text-imme-accent">m →</span>
                    </div>

                    <div className="space-y-2">
                      {stats.contributionsStats.series.map((item, idx) => {
                        const zoneMeta = DZ_MAP[item.zoneId];
                        return (
                          <div
                            key={`${item.rawDate}-${item.startTime}-${idx}`}
                            className="p-2.5 rounded-[12px] bg-imme-secondary border border-imme-border space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span className="font-medium text-imme-text truncate">
                                {item.fullName}
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {zoneMeta && (
                                  <span
                                    className="px-1.5 py-0.5 rounded text-[10px] font-semibold text-[#050D12]"
                                    style={{ backgroundColor: zoneMeta.color }}
                                  >
                                    {t.coin.wheelPrefix} {zoneMeta.id}
                                  </span>
                                )}
                                {item.cms3 && (
                                  <span
                                    className="text-[10px] font-medium"
                                    style={{ color: getReadableAccent(TIME_CATEGORY_COLORS[item.cms3], isLight) }}
                                  >
                                    {t.cms3.items[item.cms3].label}
                                  </span>
                                )}
                              </div>
                            </div>

                            <p className="text-[10px] text-imme-muted tabular-nums">
                              {formatReadableDate(item.rawDate, language)} ·{' '}
                              {formatTime12h(item.startTime)} – {formatTime12h(item.endTime)}
                            </p>

                            <div className="flex items-center gap-2">
                              <span
                                className="w-4 text-[12px] font-bold text-right tabular-nums shrink-0"
                                style={{ color: getReadableAccent('#80B9E9', isLight) }}
                              >
                                {item.i}
                              </span>
                              <div className="flex-1 min-w-0">
                                <MirrorComparisonBar
                                  leftValue={item.i}
                                  rightValue={item.m}
                                  heightClass="h-2"
                                />
                              </div>
                              <span className="w-4 text-[12px] font-bold text-imme-accent text-left tabular-nums shrink-0">
                                {item.m}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </section>
          </>
        )}
      </div>
    </MobileScreenContainer>
  );
};
