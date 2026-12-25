export type EventCategory =
  | 'Workshops'
  | 'Cloud Sessions'
  | 'Hackathons'
  | 'Technical Talks'
  | 'Community Activities';

export interface ClubEvent {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  location: string;
  shortDescription: string;
  details: string;
  image: string;
  isPlaceholder?: boolean;
}

export const EVENT_CATEGORIES: readonly EventCategory[] = [
  'Workshops',
  'Cloud Sessions',
  'Hackathons',
  'Technical Talks',
  'Community Activities',
];

/**
 * Editable event entries for AWS Student Builder Group — RIT.
 * Replace placeholder items below with confirmed RIT events, dates, and photos.
 */
export const clubEvents: ClubEvent[] = [
  {
    id: 'event-01',
    title: 'Cloud Foundations Hands-On Lab',
    category: 'Workshops',
    date: 'Coming Soon',
    location: 'RIT Campus Lab',
    shortDescription:
      'Guided beginner workshop introducing core AWS concepts, IAM basics, and deploying a first static site.',
    details:
      'Coming soon — confirmed date, speaker, lab syllabus, and campus venue will be announced by the RIT organizing team.',
    image: '/assets/events/event-01.svg',
    isPlaceholder: true,
  },
  {
    id: 'event-02',
    title: 'Serverless & Modern Web Architecture',
    category: 'Cloud Sessions',
    date: 'Coming Soon',
    location: 'RIT Seminar Hall',
    shortDescription:
      'Interactive session exploring event-driven backends, APIs, and student project deployment patterns.',
    details:
      'Coming soon — confirmed session details, prerequisites, and registration notes will be announced soon.',
    image: '/assets/events/event-02.svg',
    isPlaceholder: true,
  },
  {
    id: 'event-03',
    title: 'RIT Campus Cloud Buildathon',
    category: 'Hackathons',
    date: 'Coming Soon',
    location: 'Rajarambapu Institute of Technology',
    shortDescription:
      'Team-based campus sprint where students prototype real-world solutions using cloud services.',
    details:
      'Coming soon — problem statements, team size rules, and schedule will be announced soon.',
    image: '/assets/events/event-03.svg',
    isPlaceholder: true,
  },
  {
    id: 'event-04',
    title: 'Builder Community Meetup & Talks',
    category: 'Technical Talks',
    date: 'Coming Soon',
    location: 'RIT Auditorium',
    shortDescription:
      'Peer lightning talks, project showcases, and open Q&A with student builders across branches.',
    details:
      'Coming soon — confirmed speakers and agenda will be announced soon.',
    image: '/assets/events/event-04.svg',
    isPlaceholder: true,
  },
];
