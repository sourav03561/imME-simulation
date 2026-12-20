import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Clock, Moon } from 'lucide-react';
import {
  addDaysToDateStr,
  calculateDurationMinutes,
  formatDurationLong,
  formatReadableDate,
  formatTime12h,
  getOffsetDateStr,
  getTodayDateStr,
} from '../utils/timeUtils';
import { BottomSheet } from './BottomSheet';
import { useI18n } from '../i18n/I18nContext';

interface DateTimePickerProps {
  date: string;
  startTime: string;
  endTime: string;
  followingDay: boolean;
  endDate: string;
  onChange: (next: {
    date: string;
    startTime: string;
    endTime: string;
    followingDay: boolean;
    endDate: string;
    durationMinutes: number;
  }) => void;
}

function splitTime24(time24: string): { hour12: number; minute: number; period: 'AM' | 'PM' } {
  const [hStr, mStr] = (time24 || '09:00').split(':');
  const h24 = parseInt(hStr, 10) || 0;
  const minute = parseInt(mStr, 10) || 0;
  const period: 'AM' | 'PM' = h24 >= 12 ? 'PM' : 'AM';
  const hour12 = h24 % 12 || 12;
  return { hour12, minute, period };
}

function joinTime24(hour12: number, minute: number, period: 'AM' | 'PM'): string {
  let h24 = hour12 % 12;
  if (period === 'PM') h24 += 12;
  return `${String(h24).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

const HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const MINUTES_STEP_5 = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

export const DateTimePicker: React.FC<DateTimePickerProps> = ({
  date,
  startTime,
  endTime,
  followingDay,
  endDate,
  onChange,
}) => {
  const { t, language, locale } = useI18n();
  const [timePickerTarget, setTimePickerTarget] = useState<'start' | 'end' | null>(null);
  const [tempTime, setTempTime] = useState<string>('09:00');
  const [datePickerTarget, setDatePickerTarget] = useState<'start' | 'end' | null>(null);
  const [calendarMonth, setCalendarMonth] = useState<{ year: number; month: number }>(() => {
    const [y, m] = (date || getTodayDateStr()).split('-').map(Number);
    return { year: y, month: m - 1 };
  });

  const update = (
    partial: Partial<{
      date: string;
      startTime: string;
      endTime: string;
      followingDay: boolean;
      endDate: string;
    }>
  ) => {
    const nextDate = partial.date ?? date;
    const nextStart = partial.startTime ?? startTime;
    const nextEnd = partial.endTime ?? endTime;
    let nextFollowing = partial.followingDay ?? followingDay;

    // Auto-hint following day if endTime <= startTime when user changes times directly
    if (
      (partial.startTime !== undefined || partial.endTime !== undefined) &&
      partial.followingDay === undefined &&
      nextEnd <= nextStart
    ) {
      nextFollowing = true;
    }

    const nextEndDate = nextFollowing
      ? partial.endDate && partial.endDate > nextDate
        ? partial.endDate
        : addDaysToDateStr(nextDate, 1)
      : nextDate;

    const durationMinutes = calculateDurationMinutes(
      nextDate,
      nextStart,
      nextEndDate,
      nextEnd,
      nextFollowing
    );

    onChange({
      date: nextDate,
      startTime: nextStart,
      endTime: nextEnd,
      followingDay: nextFollowing,
      endDate: nextEndDate,
      durationMinutes,
    });
  };

  const openTimePicker = (target: 'start' | 'end') => {
    setTempTime(target === 'start' ? startTime : endTime);
    setTimePickerTarget(target);
  };

  const openDatePicker = (target: 'start' | 'end') => {
    const refDate = target === 'start' ? date : endDate;
    const [y, m] = (refDate || getTodayDateStr()).split('-').map(Number);
    setCalendarMonth({ year: y, month: m - 1 });
    setDatePickerTarget(target);
  };

  const durationMinutes = calculateDurationMinutes(
    date,
    startTime,
    endDate,
    endTime,
    followingDay
  );

  const parsedTemp = splitTime24(tempTime);

  // Calendar grid generation for DatePicker BottomSheet
  const activeDateValue = datePickerTarget === 'end' ? endDate : date;
  const minDateValue = datePickerTarget === 'end' ? addDaysToDateStr(date, 1) : undefined;
  const firstDayOfMonth = new Date(calendarMonth.year, calendarMonth.month, 1);
  const startWeekday = firstDayOfMonth.getDay();
  const daysInMonth = new Date(calendarMonth.year, calendarMonth.month + 1, 0).getDate();
  const monthLabel = firstDayOfMonth.toLocaleDateString(locale, {
    month: 'long',
    year: 'numeric',
  });

  const shiftMonth = (delta: number) => {
    const d = new Date(calendarMonth.year, calendarMonth.month + delta, 1);
    setCalendarMonth({ year: d.getFullYear(), month: d.getMonth() });
  };

  return (
    <div className="space-y-4">
      <div className="bg-imme-card border border-imme-border rounded-[16px] p-4 space-y-4">
        {/* Activity Start Date */}
        <div>
          <label className="flex items-center gap-2 text-[13px] font-medium text-imme-text2 mb-1.5">
            <Calendar className="w-4 h-4 text-imme-accent" />
            {t.timeScreen.activityDate}
          </label>
          <button
            type="button"
            onClick={() => openDatePicker('start')}
            className="w-full h-[52px] px-4 rounded-[12px] bg-imme-secondary border border-imme-border hover:border-imme-accent/60 text-[15px] text-imme-text flex items-center justify-between transition"
          >
            <span className="font-medium">{formatReadableDate(date, language)}</span>
            <Calendar className="w-4 h-4 text-imme-accent" />
          </button>
        </div>

        {/* Start and End Times */}
        <div className="grid grid-cols-2 gap-3">
          <div className="min-w-0">
            <label className="flex items-center gap-1.5 text-[13px] font-medium text-imme-text2 mb-1.5">
              <Clock className="w-4 h-4 text-imme-accent" />
              {t.timeScreen.startTime}
            </label>
            <button
              type="button"
              onClick={() => openTimePicker('start')}
              className="w-full h-[52px] px-3.5 rounded-[12px] bg-imme-secondary border border-imme-border hover:border-imme-accent/60 text-[15px] text-imme-text flex items-center justify-between gap-2 transition"
            >
              <span className="font-medium tabular-nums">{formatTime12h(startTime)}</span>
              <Clock className="w-4 h-4 text-imme-accent shrink-0" />
            </button>
          </div>
          <div className="min-w-0">
            <label className="flex items-center gap-1.5 text-[13px] font-medium text-imme-text2 mb-1.5">
              <Clock className="w-4 h-4 text-imme-accent2" />
              {t.timeScreen.endTime}
            </label>
            <button
              type="button"
              onClick={() => openTimePicker('end')}
              className="w-full h-[52px] px-3.5 rounded-[12px] bg-imme-secondary border border-imme-border hover:border-imme-accent/60 text-[15px] text-imme-text flex items-center justify-between gap-2 transition"
            >
              <span className="font-medium tabular-nums">{formatTime12h(endTime)}</span>
              <Clock className="w-4 h-4 text-imme-accent2 shrink-0" />
            </button>
          </div>
        </div>

        {/* Following-day toggle */}
        <button
          type="button"
          onClick={() => update({ followingDay: !followingDay })}
          className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-[12px] border flex items-center justify-between gap-3 transition ${
            followingDay
              ? 'bg-imme-elevated border-imme-accent/60 text-imme-text'
              : 'bg-imme-secondary border-imme-border text-imme-text2'
          }`}
        >
          <span className="flex items-center gap-2.5 min-w-0 text-left">
            <Moon className="w-4 h-4 text-imme-accent shrink-0" />
            <span className="text-[13px] font-medium leading-snug">
              {t.timeScreen.overnightToggle}
            </span>
          </span>
          <span
            className={`w-11 h-6 rounded-full p-0.5 transition flex items-center shrink-0 ${
              followingDay ? 'bg-imme-accent justify-end' : 'bg-imme-border justify-start'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-imme-bg" />
          </span>
        </button>

        {followingDay && (
          <div>
            <label className="block text-[13px] font-medium text-imme-text2 mb-1.5">
              {t.timeScreen.endDate}
            </label>
            <button
              type="button"
              onClick={() => openDatePicker('end')}
              className="w-full h-[52px] px-4 rounded-[12px] bg-imme-secondary border border-imme-border hover:border-imme-accent/60 text-[15px] text-imme-text flex items-center justify-between transition"
            >
              <span className="font-medium">{formatReadableDate(endDate, language)}</span>
              <Calendar className="w-4 h-4 text-imme-accent2" />
            </button>
          </div>
        )}
      </div>

      {/* Calculated Duration Highlight */}
      <div className="bg-gradient-to-br from-imme-card to-imme-secondary border border-imme-accent/40 rounded-[16px] p-5 text-center shadow-[0_0_24px_rgb(var(--imme-accent)/0.08)]">
        <p className="text-[12px] uppercase tracking-wider font-medium text-imme-text2">
          {t.timeScreen.calculatedDuration}
        </p>
        <p className="text-[30px] font-bold text-imme-accent mt-1 leading-tight">
          {durationMinutes > 0
            ? formatDurationLong(durationMinutes, language)
            : t.timeScreen.invalidRange}
        </p>
        {durationMinutes <= 0 && (
          <p className="text-[12px] text-imme-danger mt-1">
            {t.timeScreen.invalidHint}
          </p>
        )}
      </div>

      {/* Custom Dark Time Picker BottomSheet */}
      <BottomSheet
        isOpen={timePickerTarget !== null}
        onClose={() => setTimePickerTarget(null)}
        title={
          timePickerTarget === 'start'
            ? t.timeScreen.selectStartTime
            : t.timeScreen.selectEndTime
        }
      >
        <div className="space-y-4">
          {/* Selected Time Readout & AM/PM */}
          <div className="bg-imme-card border border-imme-border rounded-[16px] p-4 flex items-center justify-between">
            <span className="text-[28px] font-bold text-imme-accent tabular-nums">
              {formatTime12h(tempTime)}
            </span>
            <div className="grid grid-cols-2 gap-1.5 bg-imme-secondary p-1 rounded-[12px] border border-imme-border">
              {(['AM', 'PM'] as const).map((p) => {
                const active = parsedTemp.period === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() =>
                      setTempTime(joinTime24(parsedTemp.hour12, parsedTemp.minute, p))
                    }
                    className={`px-3.5 py-1.5 rounded-[9px] text-[13px] font-semibold transition ${
                      active
                        ? 'bg-imme-accent text-imme-on-accent'
                        : 'text-imme-text2 hover:text-imme-text'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hour Grid */}
          <div>
            <p className="text-[12px] font-medium text-imme-text2 mb-2">{t.timeScreen.hour}</p>
            <div className="grid grid-cols-6 gap-1.5">
              {HOURS_12.map((hr) => {
                const active = parsedTemp.hour12 === hr;
                return (
                  <button
                    key={hr}
                    type="button"
                    onClick={() =>
                      setTempTime(joinTime24(hr, parsedTemp.minute, parsedTemp.period))
                    }
                    className={`h-10 rounded-[10px] text-[14px] font-semibold border transition ${
                      active
                        ? 'bg-imme-accent border-imme-accent text-imme-on-accent'
                        : 'bg-imme-card border-imme-border text-imme-text'
                    }`}
                  >
                    {hr}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Minute Grid + Fine +/- 1m controls */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-[12px] font-medium text-imme-text2">{t.timeScreen.minute}</p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setTempTime(
                      joinTime24(
                        parsedTemp.hour12,
                        (parsedTemp.minute + 59) % 60,
                        parsedTemp.period
                      )
                    )
                  }
                  className="px-2 py-0.5 rounded-[8px] bg-imme-card border border-imme-border text-[11px] text-imme-text2"
                >
                  -1m
                </button>
                <span className="text-[12px] font-semibold text-imme-text tabular-nums w-7 text-center">
                  :{String(parsedTemp.minute).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setTempTime(
                      joinTime24(
                        parsedTemp.hour12,
                        (parsedTemp.minute + 1) % 60,
                        parsedTemp.period
                      )
                    )
                  }
                  className="px-2 py-0.5 rounded-[8px] bg-imme-card border border-imme-border text-[11px] text-imme-text2"
                >
                  +1m
                </button>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {MINUTES_STEP_5.map((min) => {
                const active = parsedTemp.minute === min;
                return (
                  <button
                    key={min}
                    type="button"
                    onClick={() =>
                      setTempTime(joinTime24(parsedTemp.hour12, min, parsedTemp.period))
                    }
                    className={`h-10 rounded-[10px] text-[13px] font-semibold border transition tabular-nums ${
                      active
                        ? 'bg-imme-accent border-imme-accent text-imme-on-accent'
                        : 'bg-imme-card border-imme-border text-imme-text'
                    }`}
                  >
                    {String(min).padStart(2, '0')}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (timePickerTarget === 'start') {
                update({ startTime: tempTime });
              } else if (timePickerTarget === 'end') {
                update({ endTime: tempTime });
              }
              setTimePickerTarget(null);
            }}
            className="w-full min-h-[50px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px]"
          >
            {t.timeScreen.setTime}
          </button>
        </div>
      </BottomSheet>

      {/* Custom Dark Date Picker BottomSheet */}
      <BottomSheet
        isOpen={datePickerTarget !== null}
        onClose={() => setDatePickerTarget(null)}
        title={
          datePickerTarget === 'end'
            ? t.timeScreen.selectEndDate
            : t.timeScreen.selectActivityDate
        }
      >
        <div className="space-y-4">
          {datePickerTarget === 'start' && (
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: t.common.yesterday, val: getOffsetDateStr(-1) },
                { label: t.common.today, val: getTodayDateStr() },
                { label: t.common.tomorrow, val: getOffsetDateStr(1) },
              ].map((q) => (
                <button
                  key={q.label}
                  type="button"
                  onClick={() => {
                    update({ date: q.val });
                    setDatePickerTarget(null);
                  }}
                  className={`py-2.5 rounded-[12px] text-[12px] font-semibold border transition ${
                    date === q.val
                      ? 'bg-imme-accent/15 border-imme-accent text-imme-accent'
                      : 'bg-imme-card border-imme-border text-imme-text'
                  }`}
                >
                  {q.label}
                </button>
              ))}
            </div>
          )}

          {/* Month Header */}
          <div className="flex items-center justify-between px-1">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              className="w-10 h-10 rounded-[10px] bg-imme-card border border-imme-border flex items-center justify-center text-imme-text"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[15px] font-semibold text-imme-text">
              {monthLabel}
            </span>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className="w-10 h-10 rounded-[10px] bg-imme-card border border-imme-border flex items-center justify-center text-imme-text"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Day Grid */}
          <div>
            <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-imme-muted mb-1.5">
              {t.timeScreen.weekdaysShort.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: startWeekday }).map((_, i) => (
                <div key={`empty-${i}`} className="h-10" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const dayNum = idx + 1;
                const cellDateStr = `${calendarMonth.year}-${String(
                  calendarMonth.month + 1
                ).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                const disabled = Boolean(minDateValue && cellDateStr < minDateValue);
                const active = activeDateValue === cellDateStr;
                return (
                  <button
                    key={cellDateStr}
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      if (datePickerTarget === 'start') {
                        update({ date: cellDateStr });
                      } else if (datePickerTarget === 'end') {
                        update({ endDate: cellDateStr });
                      }
                      setDatePickerTarget(null);
                    }}
                    className={`h-10 rounded-[10px] text-[13px] font-medium transition ${
                      disabled
                        ? 'text-imme-muted/40 cursor-not-allowed'
                        : active
                        ? 'bg-imme-accent text-imme-on-accent font-bold'
                        : 'text-imme-text hover:bg-imme-card'
                    }`}
                  >
                    {dayNum}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
};
