import type { MoodName, NavItem, PlaylistCard, Track } from '../types';

export const COVER_GRADIENTS: string[] = [
  'radial-gradient(circle at 30% 25%, #ff7ab8 0, transparent 45%), radial-gradient(circle at 75% 70%, #38bdf8 0, transparent 50%), radial-gradient(circle at 60% 15%, #fbbf24 0, transparent 35%), #1b1133',
  'radial-gradient(circle at 50% 62%, #ff5252 0, transparent 44%), linear-gradient(180deg, #2d0c14, #591422)',
  'radial-gradient(circle at 25% 35%, #8b5cf6 0, transparent 45%), radial-gradient(circle at 78% 72%, #ec4899 0, transparent 48%), #181a44',
  'radial-gradient(circle at 50% 40%, #f1f5f9 0, #94a3b8 48%, #334155 100%)',
  'radial-gradient(circle at 74% 26%, #fb7185 0, transparent 40%), linear-gradient(135deg, #fce7f3, #9f1239)',
  'radial-gradient(circle at 50% 50%, #38bdf8 0, transparent 46%), radial-gradient(circle at 20% 80%, #2dd4bf 0, transparent 40%), #0c3547',
];

export const TRACKS: Track[] = [
  { id: 1, title: 'Zlatni sat', artist: 'Nova Linija', sec: 243, bg: COVER_GRADIENTS[0] },
  { id: 2, title: 'Plavi talas', artist: 'Ritam Grad', sec: 228, bg: COVER_GRADIENTS[2] },
  { id: 3, title: 'Tihi grad', artist: 'Sivo Nebo', sec: 198, bg: COVER_GRADIENTS[3] },
  { id: 4, title: 'Fokus 01', artist: 'Mono Signal', sec: 251, bg: COVER_GRADIENTS[5] },
  { id: 5, title: 'Spori dah', artist: 'Lagani Koraci', sec: 214, bg: COVER_GRADIENTS[4] },
  { id: 6, title: 'Crveni sat', artist: 'Nova Linija', sec: 267, bg: COVER_GRADIENTS[1] },
];

export const PLAYLISTS: PlaylistCard[] = [
  { name: 'Sjaj noći', count: '24 pesme', bg: COVER_GRADIENTS[0] },
  { name: 'Crveni neon', count: '18 pesama', bg: COVER_GRADIENTS[1] },
  { name: 'Lice u svetlu', count: '31 pesma', bg: COVER_GRADIENTS[2] },
  { name: 'Monohrom', count: '15 pesama', bg: COVER_GRADIENTS[3] },
  { name: 'Crvena traka', count: '12 pesama', bg: COVER_GRADIENTS[4] },
  { name: 'Dubina', count: '27 pesama', bg: COVER_GRADIENTS[5] },
];

export const MOOD_LIST: MoodName[] = ['Srećan', 'Tužan', 'Fokus', 'Chill', 'Energičan'];

export const MOOD_TITLES: Record<MoodName, string> = {
  Srećan: 'Sunčan početak dana',
  Tužan: 'Kiša na prozoru',
  Fokus: 'Duboki fokus',
  Chill: 'Sporo veče',
  Energičan: 'Pun gas',
};

export const MOOD_ART: Record<MoodName, string> = {
  Srećan: COVER_GRADIENTS[0],
  Tužan: COVER_GRADIENTS[2],
  Fokus: COVER_GRADIENTS[5],
  Chill: COVER_GRADIENTS[3],
  Energičan: COVER_GRADIENTS[1],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', to: '/', label: 'Home', d: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z' },
  { id: 'explore', to: '/explore', label: 'Explore', d: 'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5' },
  { id: 'library', to: '/library', label: 'Library', d: 'M4 6h16M4 12h10M4 18h7M18 13v6M18 19a2 2 0 11-.01 0' },
  { id: 'profile', to: '/profile', label: 'Profile', d: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0' },
];
