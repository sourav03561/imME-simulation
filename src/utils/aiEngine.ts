import { DZId, LanguageOption } from '../types/imme';

export interface AiInterpretationResult {
  suggestedZone: DZId;
  explanation: string;
  isSleep: boolean;
  needsClarification: boolean;
  clarificationQuestion?: string;
  clarificationOptions?: string[];
  extractedStartTime?: string;
  extractedEndTime?: string;
  extractedFollowingDay?: boolean;
  suggestedTimeCategory?: 'Play' | 'Work' | 'Rest' | 'Sleep';
}

function parseTimeToken(raw: string): string | null {
  const m = raw.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm|h)?$/i);
  if (!m) return null;
  let hour = parseInt(m[1], 10);
  const min = parseInt(m[2] ?? '0', 10);
  const period = m[3]?.toLowerCase();
  if (period === 'pm' && hour < 12) hour += 12;
  if (period === 'am' && hour === 12) hour = 0;
  if (hour > 23 || min > 59) return null;
  return `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
}

function hasKeyword(text: string, terms: string): boolean {
  // Unicode-aware word boundaries so accented words like "événement", "dormí", "étudier" match reliably.
  return new RegExp(`(?:^|[^\\p{L}\\p{N}])(?:${terms})(?=$|[^\\p{L}\\p{N}])`, 'u').test(text);
}

const AI_COPY: Record<
  LanguageOption,
  {
    sleep: string;
    roleOrganizer: string;
    roleParticipant: string;
    clarifyEventExplain: string;
    clarifyEventQuestion: string;
    clarifyFallbackQuestion: string;
    options: [string, string, string, string];
    zone8: string;
    zone2: string;
    zone3: string;
    zone1: string;
    zone4: string;
    fallback: string;
  }
> = {
  english: {
    sleep:
      'Sleeping is a foundational physiological need categorized under Zones 1 — Cave, Hunt & Grub, and is tracked exclusively as Sleep in time analysis.',
    roleOrganizer:
      'Because your role involved organizing, preparing, or volunteering to support others, this aligns with Zones 8 — May I Help You Euphoria.',
    roleParticipant:
      'Participating in a community event as an attendee connects with social shared experience under Zones 3 — Me & You Rendezvous.',
    clarifyEventExplain:
      'Attending vs. organizing a community event spans different developmental zones (Zones 3 vs. Zones 8).',
    clarifyEventQuestion: 'What was your role?',
    clarifyFallbackQuestion: 'Which context best describes this activity?',
    options: ['Participant', 'Organizer or volunteer', 'Both', 'Other'],
    zone8:
      'Your description emphasizes assisting, organizing, or sharing skills to benefit others — mapped to Zones 8 — May I Help You Euphoria.',
    zone2:
      'Work, livelihood, financial stewardship, skill development, and household upkeep correspond to Zones 2 — Green Nests.',
    zone3:
      'Shared time with friends, family, or a partner aligns with interpersonal connection under Zones 3 — Me & You Rendezvous.',
    zone1:
      'Physical movement, meal preparation, nourishment, and essential self-care belong to Zones 1 — Cave, Hunt & Grub.',
    zone4:
      'Independent personal interests, hobbies, rest, or self-directed exploration fit Zones 4 — All About Me.',
    fallback:
      'Based on your description, this appears to be a self-directed personal activity under Zones 4 — All About Me. Confirm or choose another zone.',
  },
  french: {
    sleep:
      'Le sommeil est un besoin physiologique fondamental classé dans Zone 1 — Caverne, Chasse & Repas, et suivi exclusivement comme Sommeil dans l’analyse temporelle.',
    roleOrganizer:
      'Votre rôle incluant l’organisation, la préparation ou le bénévolat pour aider les autres, cette activité correspond à Zone 8 — Euphorie Puis-je Vous Aider.',
    roleParticipant:
      'Participer à un événement communautaire relève d’une expérience sociale partagée sous Zone 3 — Rendez-vous Moi & Toi.',
    clarifyEventExplain:
      'Participer à un événement ou l’organiser relève de zones distinctes (Zone 3 ou Zone 8).',
    clarifyEventQuestion: 'Quel était votre rôle ?',
    clarifyFallbackQuestion: 'Quel contexte décrit le mieux cette activité ?',
    options: ['Participant', 'Organisateur ou bénévole', 'Les deux', 'Autre'],
    zone8:
      'Votre description met l’accent sur l’entraide, l’organisation ou le partage de compétences — associée à Zone 8 — Euphorie Puis-je Vous Aider.',
    zone2:
      'Le travail, les finances, le développement de compétences et l’entretien du foyer correspondent à Zone 2 — Nids Verts.',
    zone3:
      'Le temps partagé avec des amis, la famille ou un partenaire correspond au lien relationnel sous Zone 3 — Rendez-vous Moi & Toi.',
    zone1:
      'Le mouvement physique, la préparation des repas, l’alimentation et l’hygiène essentielle relèvent de Zone 1 — Caverne, Chasse & Repas.',
    zone4:
      'Les intérêts personnels autonomes, les loisirs ou l’exploration personnelle correspondent à Zone 4 — Tout Pour Moi.',
    fallback:
      'D’après votre description, cette activité semble relever d’une démarche personnelle autonome sous Zone 4 — Tout Pour Moi. Confirmez ou choisissez une autre zone.',
  },
  spanish: {
    sleep:
      'Dormir es una necesidad fisiológica fundamental clasificada en Zona 1 — Cueva, Caza y Sustento, y se registra exclusivamente como Sueño en el análisis de tiempo.',
    roleOrganizer:
      'Dado que tu rol implicó organizar, preparar o colaborar como voluntario para ayudar a otros, coincide con Zona 8 — Euforia de ¿Puedo Ayudarte?',
    roleParticipant:
      'Asistir a un evento comunitario como participante conecta con la experiencia social compartida en Zona 3 — Encuentro Tú y Yo.',
    clarifyEventExplain:
      'Asistir frente a organizar un evento comunitario abarca distintas zonas de desarrollo (Zona 3 vs. Zona 8).',
    clarifyEventQuestion: '¿Cuál fue tu rol?',
    clarifyFallbackQuestion: '¿Qué contexto describe mejor esta actividad?',
    options: ['Participante', 'Organizador o voluntario', 'Ambos', 'Otro'],
    zone8:
      'Tu descripción destaca ayudar, organizar o compartir habilidades en beneficio de otros — asignado a Zona 8 — Euforia de ¿Puedo Ayudarte?',
    zone2:
      'El trabajo, las finanzas, el aprendizaje de habilidades y el cuidado del hogar corresponden a Zona 2 — Nidos Verdes.',
    zone3:
      'El tiempo compartido con amistades, familia o pareja se alinea con la conexión interpersonal en Zona 3 — Encuentro Tú y Yo.',
    zone1:
      'El movimiento físico, la preparación de comidas, la alimentación y el cuidado básico pertenecen a Zona 1 — Cueva, Caza y Sustento.',
    zone4:
      'Los intereses personales independientes, pasatiempos o exploración personal encajan en Zona 4 — Todo Sobre Mí.',
    fallback:
      'Según tu descripción, esta actividad parece ser una experiencia personal autónoma bajo Zona 4 — Todo Sobre Mí. Confirma o elige otra zona.',
  },
};

export function interpretActivityDescription(
  rawDescription: string,
  clarificationRole?: string,
  language: LanguageOption = 'english'
): AiInterpretationResult {
  const text = rawDescription.toLowerCase().trim();
  const copy = AI_COPY[language];

  // Try extracting simple "from X to Y" / "de X à Y" / "de X a Y"
  const rangeMatch = text.match(
    /(?:from|de)\s+(\d{1,2}(?::\d{2})?\s*(?:am|pm|h)?)\s+(?:to|à|a|-)\s+(\d{1,2}(?::\d{2})?\s*(?:am|pm|h)?)/i
  );
  let extractedStartTime: string | undefined;
  let extractedEndTime: string | undefined;
  let extractedFollowingDay: boolean | undefined;

  if (rangeMatch) {
    const s = parseTimeToken(rangeMatch[1]);
    const e = parseTimeToken(rangeMatch[2]);
    if (s && e) {
      extractedStartTime = s;
      extractedEndTime = e;
      if (extractedEndTime <= extractedStartTime) {
        extractedFollowingDay = true;
      }
    }
  }

  // 1. Sleep detection (EN/FR/ES)
  if (
    hasKeyword(
      text,
      'sleep|slept|sleeping|nap|napped|went to bed|overnight rest|dormir|dormi|dormí|sommeil|sieste|sueño|siesta'
    )
  ) {
    return {
      suggestedZone: 1,
      explanation: copy.sleep,
      isSleep: true,
      needsClarification: false,
      extractedStartTime: extractedStartTime ?? '22:00',
      extractedEndTime: extractedEndTime ?? '06:00',
      extractedFollowingDay:
        extractedStartTime && extractedEndTime ? extractedFollowingDay : true,
      suggestedTimeCategory: 'Sleep',
    };
  }

  // 2. Role clarification applied across EN/FR/ES
  if (clarificationRole) {
    const normalized = clarificationRole.toLowerCase();
    if (
      normalized.includes('organizer') ||
      normalized.includes('organisateur') ||
      normalized.includes('organizador') ||
      normalized.includes('volunteer') ||
      normalized.includes('bénévole') ||
      normalized.includes('voluntario') ||
      normalized === 'both' ||
      normalized === 'les deux' ||
      normalized === 'ambos'
    ) {
      return {
        suggestedZone: 8,
        explanation: copy.roleOrganizer,
        isSleep: false,
        needsClarification: false,
        suggestedTimeCategory: 'Work',
      };
    }
    if (
      normalized.includes('participant') ||
      normalized.includes('participante')
    ) {
      return {
        suggestedZone: 3,
        explanation: copy.roleParticipant,
        isSleep: false,
        needsClarification: false,
        suggestedTimeCategory: 'Play',
      };
    }
  }

  // 3. Ambiguous community/event/gathering description -> ask clarification
  const mentionsEventOrGathering = hasKeyword(
    text,
    'community event|charity event|neighborhood event|attended a|event|gathering|meetup|workshop|événement|rassemblement|atelier|evento|reunión|taller'
  );
  const explicitVolunteer = hasKeyword(
    text,
    'volunteer|volunteering|helped organize|set up|clean up|mentor|mentoring|teaching|assisted|bénévole|bénévolat|aider à organiser|voluntario|voluntariado|ayudé a organizar'
  );
  const explicitParticipant = hasKeyword(
    text,
    'as a participant|just attended|watched|spectator|en tant que participant|como participante'
  );

  if (
    mentionsEventOrGathering &&
    !explicitVolunteer &&
    !explicitParticipant &&
    !clarificationRole
  ) {
    return {
      suggestedZone: 3,
      explanation: copy.clarifyEventExplain,
      isSleep: false,
      needsClarification: true,
      clarificationQuestion: copy.clarifyEventQuestion,
      clarificationOptions: copy.options,
    };
  }

  // 4. Volunteering / helping others -> Zones 8
  if (
    explicitVolunteer ||
    hasKeyword(text, 'helped|helping|donated|support others|caregiving|aidé|entraide|ayudé|apoyar')
  ) {
    return {
      suggestedZone: 8,
      explanation: copy.zone8,
      isSleep: false,
      needsClarification: false,
      suggestedTimeCategory: 'Work',
    };
  }

  // 5. Work / finances / skill-building / household upkeep -> Zones 2
  if (
    hasKeyword(
      text,
      'work|worked|working|project|meeting|job|office|study|studied|studying|learn|learning|bills|finance|budget|clean|cleaned|laundry|grocery|groceries|repair|coding|report|travail|travaillé|projet|réunion|bureau|étudier|factures|trabajé|trabajo|proyecto|reunión|oficina|estudiar|finanzas|facturas'
    )
  ) {
    return {
      suggestedZone: 2,
      explanation: copy.zone2,
      isSleep: false,
      needsClarification: false,
      suggestedTimeCategory: 'Work',
    };
  }

  // 6. Social / family / friends / partner -> Zones 3
  if (
    hasKeyword(
      text,
      'friend|friends|family|partner|date|dating|dinner with|lunch with|coffee with|called mom|called dad|visit|visiting|party|hangout|social|ami|amis|famille|partenaire|dîner avec|déjeuner avec|amigo|amigos|familia|pareja|cenar con|almorzar con'
    )
  ) {
    return {
      suggestedZone: 3,
      explanation: copy.zone3,
      isSleep: false,
      needsClarification: false,
      suggestedTimeCategory: 'Play',
    };
  }

  // 7. Physical survival / meals / movement / hygiene -> Zones 1
  if (
    hasKeyword(
      text,
      'walk|walked|run|running|jog|gym|workout|exercise|yoga|breakfast|lunch|dinner|meal|cook|cooked|preparing|eat|eating|shower|bath|hygiene|brush|marche|marcher|courir|sport|petit-déjeuner|repas|cuisiner|caminar|caminata|correr|desayuno|almuerzo|cena|cocinar'
    )
  ) {
    return {
      suggestedZone: 1,
      explanation: copy.zone1,
      isSleep: false,
      needsClarification: false,
      suggestedTimeCategory: 'Rest',
    };
  }

  // 8. Independent personal hobby / reflection / grooming -> Zones 4
  if (
    hasKeyword(
      text,
      'hobby|hobbies|paint|painting|draw|drawing|guitar|piano|music|read|reading|book|journal|journaling|relax|relaxing|gaming|game|movie|meditate|meditating|meditation|craft|garden|gardening|haircut|grooming|loisir|peindre|dessin|musique|lire|livre|détente|pasatiempo|pintar|dibujar|música|leer|libro|relajarse'
    )
  ) {
    return {
      suggestedZone: 4,
      explanation: copy.zone4,
      isSleep: false,
      needsClarification: false,
      suggestedTimeCategory: 'Play',
    };
  }

  // Fallback
  return {
    suggestedZone: 4,
    explanation: copy.fallback,
    isSleep: false,
    needsClarification: text.split(/\s+/).length <= 3,
    clarificationQuestion: copy.clarifyFallbackQuestion,
    clarificationOptions: copy.options,
  };
}
