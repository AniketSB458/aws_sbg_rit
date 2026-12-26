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
  imagePosition?: string;
}

/**
 * Centralized team roster for AWS Student Builder Group — RIT (Academic Year 2026-27).
 * Social icons are rendered automatically only when a non-empty URL is provided.
 */
export const teamMembers: TeamMember[] = [
  {
    id: 'member-01',
    name: 'Prachi Mohite',
    role: 'President',
    department: '',
    year: 'Academic Year 2026-27',
    image: '/assets/team/member-01.svg',
    linkedin: '',
    github: '',
    instagram: '',
    featured: true,
    isPlaceholder: true,
  },
  {
    id: 'member-02',
    name: 'Harshad Deshinge',
    role: 'Vice President',
    department: '',
    year: 'Third Year',
    image: '/assets/team/harshad-deshinge.jpg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: false,
  },
  {
    id: 'member-03',
    name: 'Faculty Coordinator Name',
    role: 'Faculty Coordinator',
    department: '',
    year: 'Faculty Advisor',
    image: '/assets/team/member-02.svg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: true,
  },
  {
    id: 'member-04',
    name: 'Salman Bagwan',
    role: 'Technical Head',
    department: '',
    year: 'Third Year',
    image: '/assets/team/salman-bagwan.jpg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: false,
  },
  {
    id: 'member-05',
    name: 'Spandan Bansode',
    role: 'Collaboration & Community Head',
    department: '',
    year: 'Academic Year 2026-27',
    image: '/assets/team/member-05.svg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: true,
  },
  {
    id: 'member-06',
    name: 'Shreya Chougule',
    role: 'Media Head',
    department: '',
    year: 'Academic Year 2026-27',
    image: '/assets/team/member-06.svg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: true,
  },
  {
    id: 'member-07',
    name: 'Jayant Gosarade',
    role: 'Event Head',
    department: '',
    year: 'Third Year',
    image: '/assets/team/jayant-gosarade.jpg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: false,
  },
  {
    id: 'member-08',
    name: 'Yogansh Bhosle',
    role: 'Secretary',
    department: '',
    year: 'Academic Year 2026-27',
    image: '/assets/team/yogansh-bhosle.jpg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: false,
  },
  {
    id: 'member-09',
    name: 'Simra Diwan',
    role: 'Co-Secretary',
    department: '',
    year: 'Academic Year 2026-27',
    image: '/assets/team/simra-diwan.jpg',
    linkedin: '',
    github: '',
    instagram: '',
    isPlaceholder: false,
  },
];
