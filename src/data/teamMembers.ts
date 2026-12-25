export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  year: string;
  image: string;
  linkedin: string;
  github: string;
  instagram: string;
  featured?: boolean;
  isPlaceholder?: boolean;
}

/**
 * Centralized team roster for AWS Student Builder Group — RIT.
 * Replace placeholder names, departments, portrait paths, and social URLs
 * with confirmed member details as they are finalized.
 * Social icons are rendered automatically only when a non-empty URL is provided.
 */
export const teamMembers: TeamMember[] = [
  {
    id: 'member-01',
    name: 'President Name',
    role: 'President',
    department: 'Computer Science & Engineering',
    year: 'Final Year',
    image: '/assets/team/member-01.svg',
    linkedin: '',
    github: '',
    instagram: '',
    featured: true,
    isPlaceholder: true,
  },
  {
    id: 'member-03',
    name: 'Vice President Name',
    role: 'Vice President',
    department: 'Information Technology',
    year: 'Third Year',
    image: '/assets/team/member-03.svg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: true,
  },
  {
    id: 'member-02',
    name: 'Faculty Coordinator Name',
    role: 'Faculty Coordinator',
    department: 'Department of CSE',
    year: 'Faculty Advisor',
    image: '/assets/team/member-02.svg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: true,
  },
  {
    id: 'member-04',
    name: 'Technical Lead Name',
    role: 'Technical Lead',
    department: 'Computer Science & Engineering',
    year: 'Third Year',
    image: '/assets/team/member-04.svg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: true,
  },
  {
    id: 'member-05',
    name: 'Cloud Lead Name',
    role: 'Cloud Lead',
    department: 'Computer Science & Engineering',
    year: 'Third Year',
    image: '/assets/team/member-05.svg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: true,
  },
  {
    id: 'member-06',
    name: 'AI/ML Lead Name',
    role: 'AI/ML Lead',
    department: 'AI & Data Science',
    year: 'Third Year',
    image: '/assets/team/member-06.svg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: true,
  },
  {
    id: 'member-07',
    name: 'Web Dev Lead Name',
    role: 'Web Development Lead',
    department: 'Information Technology',
    year: 'Third Year',
    image: '/assets/team/member-07.svg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: true,
  },
  {
    id: 'member-08',
    name: 'Events Lead Name',
    role: 'Event Management Lead',
    department: 'Electronics & Telecommunication',
    year: 'Third Year',
    image: '/assets/team/member-08.svg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: true,
  },
  {
    id: 'member-09',
    name: 'Marketing Lead Name',
    role: 'Marketing and Media Lead',
    department: 'Computer Science & Engineering',
    year: 'Second Year',
    image: '/assets/team/member-09.svg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: true,
  },
  {
    id: 'member-10',
    name: 'Community Member Name',
    role: 'Community Members',
    department: 'All Engineering Branches',
    year: 'Second Year Cohort',
    image: '/assets/team/member-10.svg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: true,
  },
];
