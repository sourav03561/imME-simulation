import React, { useMemo, useState } from 'react';
import { Search, Trash2, Edit3 } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { BottomNavigation } from '../components/BottomNavigation';
import { ActivityCard } from '../components/ActivityCard';
import { EmptyState } from '../components/EmptyState';
import { ConfirmationDialog } from '../components/ConfirmationDialog';
import { SelectSheet } from '../components/SelectSheet';
import { DEVELOPMENTAL_ZONES } from '../data/constants';
import { ActivityRecord, DZId, ScreenId, TimeCategory } from '../types/imme';
import { getOffsetDateStr, getTodayDateStr } from '../utils/timeUtils';
import { useI18n } from '../i18n/I18nContext';

interface ActivityHistoryScreenProps {
  activities: ActivityRecord[];
  onNavigate: (screen: ScreenId) => void;
  onLogActivity: () => void;
  onViewActivity: (id: string) => void;
  onEditActivity: (id: string) => void;
  onDeleteActivity: (id: string) => void;
}

export const ActivityHistoryScreen: React.FC<ActivityHistoryScreenProps> = ({
  activities,
  onNavigate,
  onLogActivity,
  onViewActivity,
  onEditActivity,
  onDeleteActivity,
}) => {
  const { t } = useI18n();
  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week' | 'month'>('all');
  const [zoneFilter, setZoneFilter] = useState<DZId | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<TimeCategory | 'all' | 'drafts'>(
    'all'
  );
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const today = getTodayDateStr();
    const weekAgo = getOffsetDateStr(-6);
    const monthAgo = getOffsetDateStr(-29);
    const q = search.trim().toLowerCase();

    return [...activities]
      .filter((a) => {
        if (categoryFilter === 'drafts') {
          if (a.status !== 'draft') return false;
        } else {
          if (a.status !== 'saved') return false;
          if (categoryFilter !== 'all' && a.cms3 !== categoryFilter) return false;
        }

        if (zoneFilter !== 'all' && a.developmentalZone !== zoneFilter) return false;

        if (dateFilter === 'today') {
          if (!(a.date === today || (a.followingDay && a.endDate === today))) return false;
        } else if (dateFilter === 'week') {
          if (a.date < weekAgo) return false;
        } else if (dateFilter === 'month') {
          if (a.date < monthAgo) return false;
        }

        if (q) {
          const hay = `${a.name || ''} ${a.description} ${a.environment.placeName} ${a.notes}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) =>
        `${b.date}T${b.startTime}`.localeCompare(`${a.date}T${a.startTime}`)
      );
  }, [activities, search, dateFilter, zoneFilter, categoryFilter]);

  return (
    <MobileScreenContainer
      bottomNav={
        <BottomNavigation
          currentScreen="history"
          onNavigate={onNavigate}
          onLogActivity={onLogActivity}
        />
      }
    >
      <div className="pt-4 space-y-4">
        <div>
          <h1 className="text-[24px] font-bold text-imme-text">{t.history.title}</h1>
          <p className="text-[13px] text-imme-text2 mt-0.5">
            {t.history.subtitle}
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-imme-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.history.searchPlaceholder}
            className="w-full h-[48px] pl-10 pr-4 rounded-[12px] bg-imme-secondary border border-imme-border text-[14px] text-imme-text placeholder:text-imme-muted focus:outline-none focus:border-imme-accent"
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-2 gap-2.5 min-w-0">
          <SelectSheet
            ariaLabel={t.history.filterDateAria}
            title={t.history.filterDateTitle}
            heightClass="h-[42px]"
            value={dateFilter}
            onChange={(val) =>
              setDateFilter(val as 'all' | 'today' | 'week' | 'month')
            }
            options={[
              { value: 'all', label: t.history.allDates },
              { value: 'today', label: t.common.today },
              { value: 'week', label: t.history.past7 },
              { value: 'month', label: t.history.past30 },
            ]}
          />

          <SelectSheet
            ariaLabel={t.history.filterZoneAria}
            title={t.intelligence.filterTitle}
            heightClass="h-[42px]"
            value={String(zoneFilter)}
            onChange={(val) =>
              setZoneFilter(val === 'all' ? 'all' : (Number(val) as DZId))
            }
            options={[
              { value: 'all', label: t.history.allZones },
              ...DEVELOPMENTAL_ZONES.map((z) => {
                const zName = t.coin.zones[z.id]?.name ?? z.name;
                return {
                  value: String(z.id),
                  label: z.pending
                    ? `${t.coin.wheelPrefix} ${z.id} · ${zName} ${t.intelligence.lockedSuffix}`
                    : `${t.coin.wheelPrefix} ${z.id} · ${zName}`,
                  color: z.color,
                  locked: Boolean(z.pending),
                };
              }),
            ]}
          />
        </div>

        {/* Category Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto imme-scroll pb-1">
          {(
            [
              { id: 'all', label: t.common.all },
              { id: 'Play', label: t.cms3.items.Play.label },
              { id: 'Work', label: t.cms3.items.Work.label },
              { id: 'Rest', label: t.cms3.items.Rest.label },
              { id: 'Sleep', label: t.cms3.items.Sleep.label },
              { id: 'drafts', label: t.history.drafts },
            ] as const
          ).map((cat) => {
            const active = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-[10px] text-[12px] font-medium border transition ${
                  active
                    ? 'bg-imme-accent/15 border-imme-accent text-imme-accent'
                    : 'bg-imme-card border-imme-border text-imme-text2'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* List */}
        {filtered.length === 0 ? (
          <EmptyState
            title={t.history.emptyTitle}
            description={t.history.emptyDesc}
            actionLabel={t.home.logActivityBtn}
            onAction={onLogActivity}
          />
        ) : (
          <div className="space-y-3 pb-4">
            {filtered.map((act) => (
              <div key={act.id} className="space-y-1.5">
                <ActivityCard
                  activity={act}
                  onClick={() => onViewActivity(act.id)}
                />
                <div className="flex justify-end gap-2 px-1">
                  <button
                    type="button"
                    onClick={() => onEditActivity(act.id)}
                    className="px-3 py-1.5 rounded-[10px] bg-imme-card border border-imme-border text-[11px] font-medium text-imme-accent flex items-center gap-1"
                  >
                    <Edit3 className="w-3 h-3" />
                    {t.common.edit}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTargetId(act.id)}
                    className="px-3 py-1.5 rounded-[10px] bg-imme-card border border-imme-border text-[11px] font-medium text-imme-danger flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    {t.common.delete}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmationDialog
        isOpen={Boolean(deleteTargetId)}
        title={t.history.deleteTitle}
        message={t.history.deleteMsg}
        confirmLabel={t.common.delete}
        destructive
        onConfirm={() => {
          if (deleteTargetId) onDeleteActivity(deleteTargetId);
          setDeleteTargetId(null);
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </MobileScreenContainer>
  );
};
