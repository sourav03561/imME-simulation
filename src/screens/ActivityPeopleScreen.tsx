import React, { useState } from 'react';
import { User, Users, Plus, Trash2, ArrowRight } from 'lucide-react';
import { MobileScreenContainer } from '../components/MobileScreenContainer';
import { AppHeader } from '../components/AppHeader';
import { RELATIONSHIP_OPTIONS } from '../data/constants';
import { PersonEntry, RelationshipType } from '../types/imme';
import { formatTemplate, useI18n } from '../i18n/I18nContext';

interface ActivityPeopleScreenProps {
  peopleMode: 'alone' | 'with-others' | null;
  people: PersonEntry[];
  onChange: (mode: 'alone' | 'with-others', people: PersonEntry[]) => void;
  onContinue: () => void;
  onBack: () => void;
}

export const ActivityPeopleScreen: React.FC<ActivityPeopleScreenProps> = ({
  peopleMode,
  people,
  onChange,
  onContinue,
  onBack,
}) => {
  const { t } = useI18n();
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState<RelationshipType>('Friend');
  const [notes, setNotes] = useState('');

  const mode = peopleMode ?? 'alone';

  const handleAddPerson = () => {
    if (!name.trim()) return;
    const entry: PersonEntry = {
      id: `person-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      name: name.trim(),
      relationship,
      notes: notes.trim(),
    };
    onChange('with-others', [...people, entry]);
    setName('');
    setNotes('');
  };

  const handleRemovePerson = (id: string) => {
    onChange(
      'with-others',
      people.filter((p) => p.id !== id)
    );
  };

  return (
    <MobileScreenContainer
      header={
        <AppHeader
          title={t.people.title}
          subtitle={t.people.subtitle}
          onBack={onBack}
        />
      }
    >
      <div className="pt-5 space-y-5 pb-6">
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onChange('alone', [])}
            className={`min-h-[84px] p-4 rounded-[16px] border flex flex-col items-center justify-center gap-2 transition ${
              mode === 'alone'
                ? 'bg-[#19363D] border-[#00E5A0] text-[#00E5A0] shadow-[0_0_16px_rgba(0,229,160,0.15)]'
                : 'bg-[#10252B] border-[#254047] text-[#94A8AE]'
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-[14px] font-semibold">{t.people.alone}</span>
          </button>

          <button
            type="button"
            onClick={() => onChange('with-others', people)}
            className={`min-h-[84px] p-4 rounded-[16px] border flex flex-col items-center justify-center gap-2 transition ${
              mode === 'with-others'
                ? 'bg-[#19363D] border-[#00E5A0] text-[#00E5A0] shadow-[0_0_16px_rgba(0,229,160,0.15)]'
                : 'bg-[#10252B] border-[#254047] text-[#94A8AE]'
            }`}
          >
            <Users className="w-6 h-6" />
            <span className="text-[14px] font-semibold">{t.people.withOthers}</span>
          </button>
        </div>

        {mode === 'with-others' && (
          <div className="space-y-4">
            {/* Added People List */}
            {people.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-[13px] font-semibold text-[#94A8AE]">
                  {formatTemplate(t.people.addedCount, { n: people.length })}
                </h3>
                {people.map((person) => (
                  <div
                    key={person.id}
                    className="bg-[#10252B] border border-[#254047] rounded-[14px] p-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-[15px] font-semibold text-[#F5F8FA] truncate">
                          {person.name}
                        </p>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#091B20] border border-[#254047] text-[#00E5A0]">
                          {t.people.relationships[person.relationship]}
                        </span>
                      </div>
                      {person.notes && (
                        <p className="text-[12px] text-[#94A8AE] mt-1">{person.notes}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemovePerson(person.id)}
                      aria-label={`Remove ${person.name}`}
                      className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[#E78F89] hover:bg-[#E78F89]/15 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Add Person Form */}
            <div className="bg-[#10252B] border border-[#254047] rounded-[16px] p-4 space-y-3">
              <h3 className="text-[15px] font-semibold text-[#F5F8FA]">
                {t.people.addPerson}
              </h3>
              <div>
                <label className="block text-[12px] text-[#94A8AE] mb-1">
                  {t.people.nameLabel}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.people.namePlaceholder}
                  className="w-full h-[48px] px-3.5 rounded-[12px] bg-[#091B20] border border-[#254047] text-[14px] text-[#F5F8FA] placeholder:text-[#647C85] focus:outline-none focus:border-[#00E5A0]"
                />
              </div>

              <div>
                <label className="block text-[12px] text-[#94A8AE] mb-1.5">
                  {t.people.relationshipLabel}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {RELATIONSHIP_OPTIONS.map((rel) => {
                    const active = relationship === rel;
                    return (
                      <button
                        key={rel}
                        type="button"
                        onClick={() => setRelationship(rel)}
                        className={`px-3 py-1.5 rounded-[10px] text-[12px] font-medium border transition ${
                          active
                            ? 'bg-[#00E5A0] text-[#050D12] border-[#00E5A0]'
                            : 'bg-[#091B20] text-[#94A8AE] border-[#254047]'
                        }`}
                      >
                        {t.people.relationships[rel]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[12px] text-[#94A8AE] mb-1">
                  {t.people.notesLabel}
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.people.notesPlaceholder}
                  className="w-full h-[46px] px-3.5 rounded-[12px] bg-[#091B20] border border-[#254047] text-[14px] text-[#F5F8FA] placeholder:text-[#647C85] focus:outline-none focus:border-[#00E5A0]"
                />
              </div>

              <button
                type="button"
                disabled={!name.trim()}
                onClick={handleAddPerson}
                className="w-full min-h-[46px] rounded-[12px] bg-[#19363D] border border-[#00E5A0]/50 text-[#00E5A0] font-semibold text-[14px] flex items-center justify-center gap-1.5 disabled:opacity-40"
              >
                <Plus className="w-4 h-4" />
                {t.people.addPersonBtn}
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            if (!peopleMode) {
              onChange('alone', []);
            }
            onContinue();
          }}
          className="w-full min-h-[52px] rounded-[12px] bg-[#00E5A0] text-[#050D12] font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,229,160,0.28)] active:scale-[0.98] transition"
        >
          {t.common.continue}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
