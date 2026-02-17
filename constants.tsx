
import React from 'react';
import { Project, Skill } from './types';

export const COLORS = {
  yellow: '#FEF7C5',
  pink: '#FFB4DA',
  green: '#D5FFC9',
  cream: '#FFF8E9',
  lilac: '#F5D1EF',
  blue: '#BCD3F9',
  lightPink: '#FFF4FD',
  peach: '#FFCBBF',
  darkBg: '#121212',
  darkSurface: '#1E1E1E'
};

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Rooted Organics',
    category: 'Advertising & Brand Design',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2070&auto=format&fit=crop',
    description: 'A series of creative ads and social media campaigns for an organic foods brand, emphasizing freshness and local sourcing.',
    year: '2023',
    color: COLORS.green
  },
  {
    id: '2',
    title: 'The Spice Trail',
    category: 'Packaging Design',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2070&auto=format&fit=crop',
    description: 'Label and packaging design for a premium spice brand, incorporating intricate patterns and experimental typography.',
    year: '2024',
    color: COLORS.peach
  },
  {
    id: '3',
    title: 'Echoes of the Forest',
    category: 'Illustration',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2069&auto=format&fit=crop',
    description: 'An illustrated storybook project exploring nature through mixed media: watercolors, pencil, and digital touch-ups.',
    year: '2023',
    color: COLORS.blue
  },
  {
    id: '4',
    title: 'Beaded Bliss',
    category: 'Entrepreneurship',
    image: 'https://images.unsplash.com/photo-1621243804936-775306a8f2e3?q=80&w=2070&auto=format&fit=crop',
    description: 'Visual identity and product design for a handmade beaded jewelry business, blending Gen-Z aesthetics with craft heritage.',
    year: '2024',
    color: COLORS.pink
  }
];

export const SKILLS: Skill[] = [
  { name: 'Adobe Photoshop', percentage: 80, icon: '🎨' },
  { name: 'Adobe Illustrator', percentage: 95, icon: '✒️' },
  { name: 'After Effects', percentage: 75, icon: '🎞️' },
  { name: 'InDesign', percentage: 95, icon: '📖' },
  { name: 'Figma', percentage: 45, icon: '📱' },
  { name: 'FontLab', percentage: 65, icon: '🔤' },
  { name: 'Typography', percentage: 80, icon: '🖋️' },
  { name: 'Packaging', percentage: 85, icon: '📦' }
];

export const MUSIC_SUGGESTIONS = [
  { title: "Lavender Haze", artist: "Taylor Swift", link: "#" },
  { title: "Wildflower", artist: "Billie Eilish", link: "#" },
  { title: "Espresso", artist: "Sabrina Carpenter", link: "#" },
  { title: "Dancing Queen", artist: "ABBA", link: "#" }
];
