// ═══════════════════════════════════════════
// DATA — Jennifer Liu Admissions Evaluation
// ═══════════════════════════════════════════

export interface SectionMeta {
  id: number;
  title: string;
  shortName: string;
  rating: number;
  color: string;
  cssVar: string;
}

export const sections: SectionMeta[] = [
  { id: 1, title: 'Academic Evaluation',       shortName: 'Academic',    rating: 4.8, color: '#0891B2', cssVar: '--teal'   },
  { id: 2, title: 'Extracurricular',            shortName: 'Extracurr.',  rating: 5.0, color: '#D97706', cssVar: '--gold'   },
  { id: 3, title: 'Career Readiness',           shortName: 'Career',      rating: 4.5, color: '#059669', cssVar: '--green'  },
  { id: 4, title: 'Awards & Recognition',       shortName: 'Awards',      rating: 4.7, color: '#7C3AED', cssVar: '--violet' },
  { id: 5, title: 'Narrative & Fit',            shortName: 'Narrative',   rating: 4.6, color: '#D97706', cssVar: '--gold'   },
  { id: 6, title: 'Top Strengths',              shortName: 'Strengths',   rating: 4.9, color: '#059669', cssVar: '--green'  },
  { id: 7, title: 'Red Flags',                  shortName: 'Red Flags',   rating: 3.4, color: '#DC2626', cssVar: '--red'    },
];

// ── Section 1 ──────────────────────────────

export interface StatCard {
  label: string;
  value: string;
  note: string;
  description: string;
}

export const academicStats: StatCard[] = [
  {
    label: 'Unweighted GPA',
    value: '3.95',
    note: 'Near-perfect',
      description: "Ranks in the top 0.4% of her class at one of Texas's most competitive public high schools. Not grade-inflated — validated externally by National Merit Scholar status.",
  },
  {
    label: 'Class Rank',
    value: '6 / 1,390',
    note: 'Top 0.4%',
    description: '6th out of 1,390 at Plano West — a genuinely rigorous environment. The committee cannot dismiss this as a soft school.',
  },
  {
    label: 'SAT Score',
    value: '1590',
    note: '99th percentile',
    description: 'Confirms academic strength is real. A 1590 from a top-ranked student is a clean, unambiguous signal to any reader.',
  },
];

export interface ComparisonStat {
  label: string;
  studentVal: string;
  avgVal: string;
  tag: string;
  tagClass: string;
}

export const comparisonStats: ComparisonStat[] = [
  {
    label: 'Unweighted GPA',
    studentVal: '3.95',
    avgVal: '3.42',
    tag: 'Significantly Above',
    tagClass: 'cmp-exceptional',
  },
  {
    label: 'Class Rank',
    studentVal: 'Top 0.4%',
    avgVal: 'Top 8–12%',
    tag: 'Significantly Above',
    tagClass: 'cmp-exceptional',
  },
  {
    label: 'SAT Score',
    studentVal: '1590',
    avgVal: '1240',
    tag: 'Significantly Above',
    tagClass: 'cmp-exceptional',
  },
];

export const academicGapText = `The one academic gap the committee would flag is the absence of specific AP course names and scores on the resume. AP Scholar with Distinction (2021, 2022) and National AP Scholar (2022) confirm strong AP performance across multiple subjects, but individual course names and exam scores are not listed. Admissions readers want to see which subjects she challenged herself in — this should be clarified in the Common App course section.`;

// ── Section 2 ──────────────────────────────

export type TierLevel = 1 | 2 | 3 | 4;
export type TierClass = 'tier-gold' | 'tier-violet' | 'tier-blue' | 'tier-green' | 'tier-grey';

export interface Activity {
  name: string;
  type: string;
  tier: TierLevel;
  tierClass: TierClass;
  tierLabel: string;
  impact: number;
  description: string;
}

export const activities: Activity[] = [
  {
    name: 'Founder & President — Axis',
    type: 'Leadership / Social Entrepreneurship',
    tier: 1,
    tierClass: 'tier-gold',
    tierLabel: 'Tier 1',
    impact: 5,
    description: 'Founded organization, taught choreography to 30–50 members, ran charity events, managed social media, handled financials. Multi-dimensional leadership with real community impact. Self-initiated in 12th grade — the timing is a minor flag but the scope is genuine.',
  },
  {
    name: 'Dancing for a Cause — 380 hrs, 2019–2023',
    type: 'Performing Arts / Community Service',
    tier: 1,
    tierClass: 'tier-gold',
    tierLabel: 'Tier 1',
    impact: 5,
    description: 'Four-year sustained commitment, 380 documented hours, performed at national venues (World of Dance Dallas + LA Finals), raised funds for disease research and refugee aid. The longevity and external competition results elevate this to Tier 1.',
  },
  {
    name: 'Captain — Impact N\' Change Youth Competitive Dance Team',
    type: 'Athletics / Performing Arts',
    tier: 1,
    tierClass: 'tier-gold',
    tierLabel: 'Tier 1',
    impact: 5,
    description: 'Captaincy of a competitive team is earned through merit. First Place + Crowd Favorite at Dallas Hip Hop Festival 2023 confirms competitive excellence, not just participation.',
  },
  {
    name: 'Lead Teacher — Chinaway Volunteer Program (160 hrs)',
    type: 'Teaching / Cross-Cultural Service',
    tier: 2,
    tierClass: 'tier-violet',
    tierLabel: 'Tier 2',
    impact: 4,
    description: 'Created original curriculum, taught classes of 50 students in China, mentored fellow volunteers. Cross-cultural teaching is a distinctive and rare activity for a high school student. Tier 2 due to limited duration (2 years).',
  },
  {
    name: 'Secretary — Key Club International',
    type: 'Student Government / Service',
    tier: 2,
    tierClass: 'tier-violet',
    tierLabel: 'Tier 2',
    impact: 3,
    description: 'Financial management, regional communications, and record-keeping. Functional leadership role. Tier 2 for the officer title and organizational responsibility.',
  },
  {
    name: 'President — Jasper Dancing for a Cause (10th grade)',
    type: 'Performing Arts / Leadership',
    tier: 3,
    tierClass: 'tier-blue',
    tierLabel: 'Tier 3',
    impact: 3,
    description: 'Led 50–90 members, created choreography, organized charity performances. Strong for 10th grade. Superseded by the later Axis founding, but shows leadership pattern starting early.',
  },
  {
    name: 'NHS, National Art Honors Society, Environmental Club',
    type: 'Academic Honor Society / Club',
    tier: 4,
    tierClass: 'tier-green',
    tierLabel: 'Tier 4',
    impact: 1,
    description: 'Membership without significant leadership or output. Standard resume filler. NHS membership confirms academic standing; the rest add minimal value.',
  },
];

export const extracurricularSummary = [
  '3 Tier 1 activities — an unusually strong extracurricular profile for any applicant pool.',
  'Consistent theme: creative talent deployed in service of community across every major activity.',
  'Four years of sustained dance philanthropy combined with two founded or led organizations.',
  'National competitive dance results (World of Dance LA Finals, Dallas Hip Hop Festival 1st Place) prove the commitment is elite-level.',
  'The committee would find this profile genuinely memorable — it tells one coherent story.',
];

// ── Section 3 ──────────────────────────────

export const careerContent = {
  ratingTag: 'Well-Developed',
  ratingClass: 'tag-green',
  doingWell: [
    'Pursued intentional academic enrichment at three elite institutions: Yale (Business & Entrepreneurship), Columbia (Finance & Investment Management), and Stanford via Coursera (Giving 2.0, Philanthropy).',
    'The Candid funder relations course signals she is already thinking like a practitioner, not just a student.',
    'Each program is progressively more specialized — this is not box-checking, it is deliberate career construction.',
  ],
  differentiated: [
    'Very few high school students can claim enrichment at Yale, Columbia, and Stanford simultaneously.',
    'The transition from leadership camp → business → finance → philanthropy/impact shows a clear intellectual arc over time.',
    'Cross-cultural teaching in China adds a rare global dimension to an already distinctive profile.',
  ],
  narrativeMeaning: [
    'The progression from artistic talent to organizational leadership to academic entrepreneurship is coherent and compelling.',
    'She is building toward something specific: social entrepreneurship at the intersection of arts, community, and impact-driven finance.',
    'Career readiness is among the strongest aspects of this profile — the committee would have no trouble visualizing her at a top university.',
  ],
};

// ── Section 4 ──────────────────────────────

export type AwardLevel = 'national' | 'state' | 'regional' | 'local';

export interface Award {
  name: string;
  level: AwardLevel;
  levelClass: string;
  levelLabel: string;
}

export const awards: Award[] = [
  { name: 'National Merit Scholar',                               level: 'national', levelClass: 'lvl-national', levelLabel: 'National' },
  { name: 'National AP Scholar',                                  level: 'national', levelClass: 'lvl-national', levelLabel: 'National' },
  { name: 'AP Scholar with Distinction (×2)',                     level: 'national', levelClass: 'lvl-national', levelLabel: 'National' },
  { name: 'Gold Presidential Volunteer Service Award (×2)',       level: 'national', levelClass: 'lvl-national', levelLabel: 'National' },
  { name: 'World of Dance Finals — Los Angeles (Exhibition)',     level: 'national', levelClass: 'lvl-national', levelLabel: 'National' },
  { name: 'Texas VASE Silver Seal + 4 Bronze Seals',             level: 'state',    levelClass: 'lvl-state',    levelLabel: 'State'    },
  { name: 'Scholastic Arts & Writing — Regional Silver Key',     level: 'regional', levelClass: 'lvl-regional', levelLabel: 'Regional' },
  { name: 'Dallas Hip Hop Dance Festival — 1st Place + Crowd Favorite', level: 'regional', levelClass: 'lvl-regional', levelLabel: 'Regional' },
  { name: 'Pride of Plano Visual Arts Exhibition (×2)',          level: 'local',    levelClass: 'lvl-local',    levelLabel: 'Local'    },
];

export const awardsSummary = `The award profile is strong and multi-domain — academic (National Merit, AP Scholar), service (Presidential Service Award ×2), performing arts (World of Dance, Dallas festivals), and visual arts (Scholastic, VASE). National Merit alone puts her in a distinctive category. The breadth here is rare: external validation across three completely different domains.`;

// ── Section 5 ──────────────────────────────

export const narrativeSpike = '"Mission-driven artist and community builder who turns creative talent into measurable social impact"';

export const committeeDescription = [
  'Jennifer Liu is a National Merit Scholar and top-0.4% student from a highly competitive Texas public school who has spent four years building organizations and raising funds for charitable causes through competitive dance and philanthropy.',
  'She is a rare combination: academically exceptional, artistically accomplished at a national level, and already functioning as a social entrepreneur with real organizational impact.',
];

export interface FitMetric {
  name: string;
  shortName: string;
  value: number;
  avgApplicant: number;
  color: string;
  tag: string;
  tagClass: string;
  description: string;
}

export const fitMetrics: FitMetric[] = [
  {
    name: 'Academic Fit',
    shortName: 'Academic',
    value: 98,
    avgApplicant: 68,
    color: '#0891B2',
    tag: 'Exceptional',
    tagClass: 'cmp-exceptional',
    description: 'Near-perfect GPA, top-0.4% rank, 1590 SAT, National Merit — Jennifer clears every academic threshold at even the most selective schools. The committee sees this as one of the strongest academic packages in any cycle.',
  },
  {
    name: 'Intellectual Curiosity',
    shortName: 'Curiosity',
    value: 90,
    avgApplicant: 62,
    color: '#7C3AED',
    tag: 'Significantly Above',
    tagClass: 'cmp-above',
    description: 'Yale, Columbia, and Stanford enrichment programs signal genuine curiosity beyond the classroom. The Candid funder relations course is particularly noteworthy — it is practitioner-level thinking at a high school age.',
  },
  {
    name: 'Community Contribution',
    shortName: 'Community',
    value: 96,
    avgApplicant: 55,
    color: '#059669',
    tag: 'Exceptional',
    tagClass: 'cmp-exceptional',
    description: '380 documented volunteer hours, two founded organizations, cross-cultural teaching for 50 students in China, charity performances across multiple years. This is one of the strongest community contribution profiles in the applicant pool.',
  },
  {
    name: 'Leadership Potential',
    shortName: 'Leadership',
    value: 94,
    avgApplicant: 58,
    color: '#D97706',
    tag: 'Exceptional',
    tagClass: 'cmp-exceptional',
    description: 'Founded Axis, captained a competitive dance team, served as Key Club Secretary, led 50–90 members as President of Jasper Dancing for a Cause. A proven builder and organizational leader — not just a participant.',
  },
  {
    name: 'Values Alignment',
    shortName: 'Values',
    value: 95,
    avgApplicant: 54,
    color: '#059669',
    tag: 'Exceptional',
    tagClass: 'cmp-exceptional',
    description: 'Mission-driven schools (Georgetown, Northwestern, Emory, Tufts, Rice) will find Jennifer\'s story of using creative talent in service of community deeply aligned with their institutional values. She is not just a strong applicant — she is the right kind of applicant.',
  },
  {
    name: 'Diversity of Perspective',
    shortName: 'Diversity',
    value: 78,
    avgApplicant: 68,
    color: '#B45309',
    tag: 'Above Average',
    tagClass: 'cmp-above',
    description: 'Cross-cultural teaching in China is a genuine differentiator, but Jennifer\'s profile does not yet articulate a distinct global viewpoint or underrepresented background. This is the one dimension below 90% and is directly addressable in the personal essay.',
  },
];

// ── Section 6 ──────────────────────────────

export interface Strength {
  title: string;
  bullets: string[];
}

export const strengths: Strength[] = [
  {
    title: 'National-level academic credentials in a rigorous environment',
    bullets: [
      'Rank 6/1390 at Plano West — one of Texas\'s most competitive public schools.',
      'SAT 1590 confirms academic strength is real, not grade-inflated.',
      'National Merit Scholar and National AP Scholar add external, independent validation.',
      'The committee cannot dismiss this as grade inflation or a weak school.',
    ],
  },
  {
    title: 'Proven social entrepreneur — not a joiner, a founder',
    bullets: [
      'Founded Axis from scratch in senior year with genuine multi-dimensional operations.',
      'Led Dancing for a Cause for 4 continuous years — longevity that proves authentic commitment.',
      'Created original curriculum for Chinaway and taught 50 students cross-culturally.',
      'The committee sees hundreds of club members; it rarely sees a student who built organizations.',
    ],
  },
  {
    title: 'National competitive dance performance + First Place',
    bullets: [
      'World of Dance Finals (Los Angeles) — national stage, not just local participation.',
      'Dallas Hip Hop Festival — 1st Place + Crowd Favorite in 2023.',
      'External competitive validation in a talent domain is rare in admissions.',
      'Proves the dance commitment is elite-level, not recreational.',
    ],
  },
  {
    title: 'Elite university enrichment across three institutions',
    bullets: [
      'Yale (Business & Entrepreneurship), Columbia (Finance & Investment Management), Stanford via Coursera.',
      'Progressively more specialized — signals intentional career direction, not box-checking.',
      'Demonstrates she can already operate in university-level environments.',
      'Few high school students can claim active coursework at all three simultaneously.',
    ],
  },
  {
    title: 'Coherent multi-year narrative with a clear spike',
    bullets: [
      'Every major activity reinforces the same story: creative talent + community service + organizational leadership.',
      'The committee can write Jennifer\'s story in one sentence — that is genuinely rare.',
      'No random activities, no disconnected interests — a curated, intentional identity.',
      'The spike is undeniable: mission-driven artist and community builder.',
    ],
  },
];

// ── Section 7 ──────────────────────────────

export type FlagSeverity = 'moderate' | 'minor';

export interface RedFlag {
  title: string;
  notes: string[];
  severity: FlagSeverity;
  severityColor: string;
}

export const redFlags: RedFlag[] = [
  {
    title: 'Axis was founded in 12th grade — timing raises questions',
    notes: [
      'Late-starting activities can signal application padding to experienced readers.',
      'Jennifer must address this in her essay or activity description.',
      'Frame Axis as the natural evolution of 4 years of Dancing for a Cause and Jasper leadership.',
      'The progression makes it credible; the framing must make it explicit.',
    ],
    severity: 'moderate',
    severityColor: '#B45309',
  },
  {
    title: 'No quantified impact anywhere on the resume',
    notes: [
      'Raised funds for "various causes" — but never states how much.',
      'Performed for "senior assisted facilities" — no mention of number of people or events.',
      'Admissions officers want numbers: $X raised, Y people served, Z events organized.',
      'The impact is real — it is simply not documented in a way the committee can evaluate.',
    ],
    severity: 'moderate',
    severityColor: '#B45309',
  },
  {
    title: 'AP course names and individual scores are missing',
    notes: [
      'The resume lists AP Scholar awards but not which APs were taken or what scores were earned.',
      'Admissions readers fill this gap from the Common App course section.',
      'If scores include any 2s or 3s, she should be prepared to address course selection in interviews.',
      'This is fixable — list every AP course and score in the Common App immediately.',
    ],
    severity: 'moderate',
    severityColor: '#B45309',
  },
  {
    title: 'Tier 4 activities dilute the overall picture',
    notes: [
      'NHS membership (listed twice), Environmental Club (one semester), National Art Honors Society — these add no value.',
      'They slightly dilute the "depth over breadth" story that makes her profile compelling.',
      'Use those Common App slots for Yale, Columbia, and Stanford programs instead.',
      'Reorder all activities by impact, not chronology.',
    ],
    severity: 'minor',
    severityColor: '#6B7280',
  },
];

// ── Right Panel ─────────────────────────────

export const overallRating = { score: 4.5, max: 5 };

export const overallLabel = 'Exceptional Profile';
export const overallSub = 'Competitive at highly selective schools including top-20 universities. Most competitive at schools valuing service, leadership, and creative talent.';

export const overallAssessmentPoints = [
  {
    num: 1,
    title: 'A genuine standout in any applicant pool.',
    text: 'The committee would read this file as a standout — academically elite, artistically accomplished at a national level, and already building real organizations in service of community.',
  },
  {
    num: 2,
    title: 'The profile is coherent and the spike is clear.',
    text: 'The combination of national-level academics, competitive dance, and social entrepreneurship is genuinely rare. The committee can write her story in one sentence.',
  },
  {
    num: 3,
    title: 'Awards provide multi-domain external validation.',
    text: 'National Merit, World of Dance, Presidential Service Award — three completely separate domains with external judges. This is not self-reported achievement; it is verified.',
  },
  {
    num: 4,
    title: 'The 4.5/5 gap is entirely presentational, not substantive.',
    text: 'Her story is strong. She just needs to tell it better on paper. The weaknesses are fixable before any application is submitted.',
  },
];

export const topActionItems = [
  {
    num: 1,
    title: 'Quantify every organizational impact.',
    text: '"Raised funds for refugee aid" becomes "Raised $4,200 for refugee aid organizations across 8 performances." Add specific numbers: dollars raised per organization, number of events, people served, members led. This single change significantly strengthens the extracurricular section.',
  },
  {
    num: 2,
    title: 'Frame the Axis founding story explicitly.',
    text: 'In the activity description and/or personal essay, make clear that Axis was the natural evolution of 4 years of Dance for a Cause leadership — not a 12th grade addition. One sentence in the activity description prevents a red flag from becoming a question mark.',
  },
  {
    num: 3,
    title: 'Drop Tier 4 activities from the Common App.',
    text: 'Remove NHS membership (listed twice), Environmental Club (one semester), and National Art Honors Society. Use those slots for the Yale, Columbia, and Stanford programs instead — they are significantly more impressive and currently buried. Reorder activities by impact, not chronology.',
  },
];
