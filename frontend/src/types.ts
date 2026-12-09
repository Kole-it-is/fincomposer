export type ThemeMode = 'dark' | 'light';
export type RepeatMode = 'off' | 'all' | 'one';
export type MoodName = 'Srećan' | 'Tužan' | 'Fokus' | 'Chill' | 'Energičan';

export interface Track {
  id: number;
  title: string;
  artist: string;
  sec: number;
  bg: string;
}

export interface PlaylistCard {
  name: string;
  count: string;
  bg: string;
}

export interface NavItem {
  id: string;
  to: string;
  label: string;
  d: string;
}
