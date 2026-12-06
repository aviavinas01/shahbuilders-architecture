export type Project = {
  title: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const featuredProjects: Project[] = [
  {
    title: 'The Courtyard House',
    location: 'Kathmandu, Nepal',
    description: 'A timber-lined home shaped around a quiet opening to the sky.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90',
    imageAlt: 'Warm, modern home interior opening toward the garden',
  },
  {
    title: 'House on the Ridge',
    location: 'Lalitpur, Nepal',
    description: 'Stone, deep shade, and broad views settle this home into its hillside.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=90',
    imageAlt: 'Sunlit contemporary living space with natural materials',
  },
  {
    title: 'Lightwell Residence',
    location: 'Kathmandu, Nepal',
    description: 'A generous central lightwell brings daylight into the heart of the home.',
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2400&q=90',
    imageAlt: 'Contemporary residence with a bright, open interior',
  },
];

export const projects: Project[] = [
  ...featuredProjects,
  {
    title: 'The Garden Court',
    location: 'Lalitpur, Nepal',
    description: 'A family home organized around a planted courtyard and shaded walkways.',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Garden-facing contemporary home with warm timber details',
  },
  {
    title: 'Cedar House',
    location: 'Kathmandu, Nepal',
    description: 'A relaxed coastal home framed by trees, timber, and open air.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Modern house surrounded by trees and a landscaped garden',
  },
  {
    title: 'Northlight Villa',
    location: 'Lalitpur, Nepal',
    description: 'A bright hillside residence that draws soft daylight deep indoors.',
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Light-filled modern living room with views of the garden',
  },
  {
    title: 'Stone & Water House',
    location: 'Kathmandu, Nepal',
    description: 'Stone walls and a reflecting pool ground this home in its landscape.',
    image:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Contemporary home with a stone facade and calm outdoor setting',
  },
  {
    title: 'The Long Verandah',
    location: 'Lalitpur, Nepal',
    description: 'A generous verandah connects everyday living with the garden.',
    image:
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Contemporary residence with an open-plan interior and garden outlook',
  },
  {
    title: 'Courtyard in the City',
    location: 'Kathmandu, Nepal',
    description: 'A compact urban home finds light and privacy around a central court.',
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Modern courtyard home with layered natural materials',
  },
];