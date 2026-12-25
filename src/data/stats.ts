export interface VerifiedStat {
  id: string;
  label: string;
  /**
   * Keep null until verified by the RIT organizing team.
   * Unconfirmed metrics (null) are automatically hidden rather than displaying fake numbers.
   */
  value: number | null;
  suffix?: string;
  description: string;
}

export const verifiedStats: VerifiedStat[] = [
  {
    id: 'active-members',
    label: 'Active Members',
    value: null,
    suffix: '+',
    description: 'RIT student builders across engineering branches',
  },
  {
    id: 'workshops-conducted',
    label: 'Workshops Conducted',
    value: null,
    suffix: '',
    description: 'Hands-on cloud and architecture sessions',
  },
  {
    id: 'projects-built',
    label: 'Projects Built',
    value: null,
    suffix: '+',
    description: 'Student prototypes and campus deployments',
  },
  {
    id: 'community-activities',
    label: 'Community Activities',
    value: null,
    suffix: '',
    description: 'Meetups, peer labs, and technical talks',
  },
];
