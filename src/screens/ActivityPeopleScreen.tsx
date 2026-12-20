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
                ? 'bg-imme-elevated border-imme-accent text-imme-accent shadow-[0_0_16px_rgb(var(--imme-accent)/0.15)]'
                : 'bg-imme-card border-imme-border text-imme-text2'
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
                ? 'bg-imme-elevated border-imme-accent text-imme-accent shadow-[0_0_16px_rgb(var(--imme-accent)/0.15)]'
                : 'bg-imme-card border-imme-border text-imme-text2'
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
                <h3 className="text-[13px] font-semibold text-imme-text2">
                  {formatTemplate(t.people.addedCount, { n: people.length })}
                </h3>
                {people.map((person) => (
                  <div
                    key={person.id}
                    className="bg-imme-card border border-imme-border rounded-[14px] p-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-[15px] font-semibold text-imme-text truncate">
                          {person.name}
                        </p>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-imme-secondary border border-imme-border text-imme-accent">
                          {t.people.relationships[person.relationship]}
                        </span>
                      </div>
                      {person.notes && (
                        <p className="text-[12px] text-imme-text2 mt-1">{person.notes}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemovePerson(person.id)}
                      aria-label={`Remove ${person.name}`}
                      className="w-9 h-9 rounded-[10px] flex items-center justify-center text-imme-danger hover:bg-imme-danger/15 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Add Person Form */}
            <div className="bg-imme-card border border-imme-border rounded-[16px] p-4 space-y-3">
              <h3 className="text-[15px] font-semibold text-imme-text">
                {t.people.addPerson}
              </h3>
              <div>
                <label className="block text-[12px] text-imme-text2 mb-1">
                  {t.people.nameLabel}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.people.namePlaceholder}
                  className="w-full h-[48px] px-3.5 rounded-[12px] bg-imme-secondary border border-imme-border text-[14px] text-imme-text placeholder:text-imme-muted focus:outline-none focus:border-imme-accent"
                />
              </div>

              <div>
                <label className="block text-[12px] text-imme-text2 mb-1.5">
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
                            ? 'bg-imme-accent text-imme-on-accent border-imme-accent'
                            : 'bg-imme-secondary text-imme-text2 border-imme-border'
                        }`}
                      >
                        {t.people.relationships[rel]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[12px] text-imme-text2 mb-1">
                  {t.people.notesLabel}
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.people.notesPlaceholder}
                  className="w-full h-[46px] px-3.5 rounded-[12px] bg-imme-secondary border border-imme-border text-[14px] text-imme-text placeholder:text-imme-muted focus:outline-none focus:border-imme-accent"
                />
              </div>

              <button
                type="button"
                disabled={!name.trim()}
                onClick={handleAddPerson}
                className="w-full min-h-[46px] rounded-[12px] bg-imme-elevated border border-imme-accent/50 text-imme-accent font-semibold text-[14px] flex items-center justify-center gap-1.5 disabled:opacity-40"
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
          className="w-full min-h-[52px] rounded-[12px] bg-imme-accent text-imme-on-accent font-semibold text-[15px] flex items-center justify-center gap-2 shadow-[0_0_20px_rgb(var(--imme-accent)/0.28)] active:scale-[0.98] transition"
        >
          {t.common.continue}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </MobileScreenContainer>
  );
};
