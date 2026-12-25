export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  span?: 'wide' | 'tall' | 'normal';
  isPlaceholder?: boolean;
}

/**
 * Editable gallery items for AWS Student Builder Group — RIT.
 * Replace local placeholder images in public/assets/gallery/ with real campus photos.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'gallery-01',
    title: 'Hands-On Cloud Workshop',
    category: 'Workshop Photo',
    caption: 'Placeholder — Replace with an RIT cloud workshop photograph.',
    image: '/assets/gallery/gallery-01.svg',
    span: 'wide',
    isPlaceholder: true,
  },
  {
    id: 'gallery-02',
    title: 'Core Organizing Team',
    category: 'Team Photograph',
    caption: 'Placeholder — Replace with the RIT AWS Student Builder Group team photo.',
    image: '/assets/gallery/gallery-02.svg',
    span: 'tall',
    isPlaceholder: true,
  },
  {
    id: 'gallery-03',
    title: 'Campus Event Kickoff',
    category: 'Event Moment',
    caption: 'Placeholder — Replace with a campus session or kickoff photo.',
    image: '/assets/gallery/gallery-03.svg',
    span: 'normal',
    isPlaceholder: true,
  },
  {
    id: 'gallery-04',
    title: 'Peer Collaboration',
    category: 'Student Collaboration',
    caption: 'Placeholder — Replace with students collaborating on cloud labs.',
    image: '/assets/gallery/gallery-04.svg',
    span: 'normal',
    isPlaceholder: true,
  },
  {
    id: 'gallery-05',
    title: 'Project Demo & Review',
    category: 'Project Demonstration',
    caption: 'Placeholder — Replace with a student project demonstration photo.',
    image: '/assets/gallery/gallery-05.svg',
    span: 'wide',
    isPlaceholder: true,
  },
  {
    id: 'gallery-06',
    title: 'Community Builders Session',
    category: 'Community Activity',
    caption: 'Placeholder — Replace with an RIT builder meetup photograph.',
    image: '/assets/gallery/gallery-06.svg',
    span: 'normal',
    isPlaceholder: true,
  },
];
