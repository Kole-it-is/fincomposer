import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { MOOD_LIST, MOOD_TITLES, TRACKS } from '../data/mock';
import type { MoodName, RepeatMode, ThemeMode, Track } from '../types';
import { cycleRepeatMode, pickNextTrackIndex } from '../utils/playback';

export interface IndexedTrack {
  track: Track;
  index: number;
}

export type TrackChangeDir = 'next' | 'prev' | null;

interface PlayerContextValue {
  theme: ThemeMode;
  dk: boolean;
  txtMain: string;
  txtSub: string;
  accentColor: string;
  finColor: string;
  toggleTheme: () => void;
  cur: number;
  curTrack: Track;
  playing: boolean;
  t: number;
  vol: number;
  muted: boolean;
  shuffle: boolean;
  repeat: RepeatMode;
  isLiked: boolean;
  likedMap: Record<number, boolean>;
  likedTracks: IndexedTrack[];
  mood: MoodName;
  gen: MoodName;
  heroTitle: string;
  moodMsg: string;
  pl: number;
  all: boolean;
  isNowPlayingOpen: boolean;
  lastChangeDir: TrackChangeDir;
  trackChangeSeq: number;
  openNowPlaying: (triggerEl?: HTMLElement | null) => void;
  closeNowPlaying: () => void;
  setMood: (m: MoodName) => void;
  setMoodMsg: (msg: string) => void;
  setPl: (idx: number) => void;
  toggleAll: () => void;
  togglePlay: () => void;
  pickTrack: (idx: number, dir?: TrackChangeDir) => void;
  handleNext: () => void;
  handlePrev: () => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  toggleLike: () => void;
  toggleLikeTrack: (idx: number) => void;
  seek: (nextT: number) => void;
  setVolume: (nextVol: number) => void;
  toggleMute: () => void;
  handleGenerate: () => void;
  handlePlayHero: () => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [playing, setPlaying] = useState(true);
  const [cur, setCur] = useState(0);
  const [t, setT] = useState(28);
  const [vol, setVol] = useState(0.65);
  const [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>('all');
  const [history, setHistory] = useState<number[]>([]);
  const [likedMap, setLikedMap] = useState<Record<number, boolean>>({ 0: true, 2: true });
  const [mood, setMoodState] = useState<MoodName>('Srećan');
  const [gen, setGen] = useState<MoodName>('Srećan');
  const [heroTitle, setHeroTitle] = useState('Jutarnji ritam za tebe');
  const [moodMsg, setMoodMsg] = useState('');
  const [pl, setPl] = useState(-1);
  const [all, setAll] = useState(false);
  const [isNowPlayingOpen, setIsNowPlayingOpen] = useState(false);
  const [lastChangeDir, setLastChangeDir] = useState<TrackChangeDir>(null);
  const [trackChangeSeq, setTrackChangeSeq] = useState(0);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const dk = theme === 'dark';
  const txtMain = dk ? '#f3f6fc' : '#132238';
  const txtSub = dk ? '#9fb0c7' : '#475569';
  const accentColor = dk ? '#7dd3fc' : '#1d74b8';
  const finColor = dk ? '#7dd3fc' : '#1d74b8';

  const likedTracks = useMemo<IndexedTrack[]>(
    () =>
      TRACKS.map((track, index) => ({ track, index })).filter(
        ({ index }) => !!likedMap[index],
      ),
    [likedMap],
  );

  const notifyTrackChange = (dir: TrackChangeDir) => {
    setLastChangeDir(dir);
    setTrackChangeSeq((s) => s + 1);
  };

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => {
      setT((prevT) => {
        const track = TRACKS[cur];
        if (prevT + 0.25 >= track.sec) {
          if (repeat === 'one') return 0;
          const nxt = pickNextTrackIndex(cur, shuffle, repeat, TRACKS.length, false);
          if (nxt < 0) {
            setPlaying(false);
            return 0;
          }
          setHistory((h) => [...h, cur].slice(-20));
          setCur(nxt);
          notifyTrackChange('next');
          return 0;
        }
        return prevT + 0.25;
      });
    }, 250);
    return () => clearInterval(id);
  }, [playing, cur, shuffle, repeat]);

  const openNowPlaying = (triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current =
      triggerEl ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setIsNowPlayingOpen(true);
  };

  const closeNowPlaying = () => {
    setIsNowPlayingOpen(false);
    const trigger = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus());
    }
  };

  const pickTrack = (idx: number, dir?: TrackChangeDir) => {
    setHistory((h) => [...h, cur].slice(-20));
    setCur(idx);
    setT(0);
    setPlaying(true);
    notifyTrackChange(dir ?? (idx >= cur ? 'next' : 'prev'));
  };

  const handleNext = () => {
    const nxt = pickNextTrackIndex(cur, shuffle, repeat, TRACKS.length, true);
    setHistory((h) => [...h, cur].slice(-20));
    setCur(nxt);
    setT(0);
    setPlaying(true);
    notifyTrackChange('next');
  };

  const handlePrev = () => {
    if (t > 4) {
      setT(0);
      setPlaying(true);
      return;
    }
    if (history.length > 0) {
      const prevIdx = history[history.length - 1];
      setHistory((h) => h.slice(0, -1));
      setCur(prevIdx);
      setT(0);
      setPlaying(true);
      notifyTrackChange('prev');
      return;
    }
    setCur((cur + TRACKS.length - 1) % TRACKS.length);
    setT(0);
    setPlaying(true);
    notifyTrackChange('prev');
  };

  const handleGenerate = () => {
    setGen(mood);
    setHeroTitle(MOOD_TITLES[mood]);
    setMoodMsg(`Napravljena mood plej-lista: ${mood} · 20 pesama iz arhive.`);
    const idx = MOOD_LIST.indexOf(mood);
    setCur(idx < 0 ? 0 : idx);
    setT(0);
    setPlaying(true);
    notifyTrackChange('next');
  };

  const handlePlayHero = () => {
    const idx = MOOD_LIST.indexOf(gen);
    setCur(idx < 0 ? 0 : idx);
    setT(0);
    setPlaying(true);
    notifyTrackChange('next');
  };

  const toggleLikeTrack = (idx: number) => {
    setLikedMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const value: PlayerContextValue = {
    theme,
    dk,
    txtMain,
    txtSub,
    accentColor,
    finColor,
    toggleTheme: () => setTheme(dk ? 'light' : 'dark'),
    cur,
    curTrack: TRACKS[cur],
    playing,
    t,
    vol,
    muted,
    shuffle,
    repeat,
    isLiked: !!likedMap[cur],
    likedMap,
    likedTracks,
    mood,
    gen,
    heroTitle,
    moodMsg,
    pl,
    all,
    isNowPlayingOpen,
    lastChangeDir,
    trackChangeSeq,
    openNowPlaying,
    closeNowPlaying,
    setMood: (m) => {
      setMoodState(m);
      setMoodMsg('');
    },
    setMoodMsg,
    setPl,
    toggleAll: () => setAll((a) => !a),
    togglePlay: () => setPlaying((p) => !p),
    pickTrack,
    handleNext,
    handlePrev,
    toggleShuffle: () => setShuffle((s) => !s),
    cycleRepeat: () => setRepeat((r) => cycleRepeatMode(r)),
    toggleLike: () => toggleLikeTrack(cur),
    toggleLikeTrack,
    seek: (nextT) => setT(nextT),
    setVolume: (nextVol) => {
      setVol(nextVol);
      setMuted(false);
    },
    toggleMute: () => setMuted((m) => !m),
    handleGenerate,
    handlePlayHero,
  };

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer(): PlayerContextValue {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used inside PlayerProvider');
  return ctx;
}
