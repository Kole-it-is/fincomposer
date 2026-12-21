import React, { useEffect, useMemo, useRef, useState } from 'react';
import { usePlayer } from '../../context/PlayerContext';
import { TRACKS } from '../../data/mock';
import TrackRow from '../common/TrackRow';
import PlayerControls from './PlayerControls';

// Jedna glatka S-kriva (kubni Bezier sa vodoravnim tangentama na oba kraja, zato nema "grbe").
// Ista kriva se koristi za isecanje omota i za svetlu ivicu stakla, pa se uvek tačno poklapaju.
const WAVE_CLIP = 'M0,0 H1 V0.96 C0.66,0.96 0.34,0.72 0,0.72 Z'; // koordinate 0..1 (clipPath)
const WAVE_EDGE = 'M100,96 C66,96 34,72 0,72'; // ista kriva u koordinatama 0..100 (ivica)

export default function NowPlayingModal() {
  const {
    isNowPlayingOpen,
    closeNowPlaying,
    cur,
    curTrack,
    playing,
    isLiked,
    likedMap,
    toggleLike,
    toggleLikeTrack,
    togglePlay,
    pickTrack,
    lastChangeDir,
    trackChangeSeq,
    dk,
    txtMain,
    txtSub,
  } = usePlayer();

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const touchStartY = useRef<number | null>(null);
  const [queueOpen, setQueueOpen] = useState(false);

  useEffect(() => {
    if (!isNowPlayingOpen) {
      setQueueOpen(false);
      return undefined;
    }

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (queueOpen) {
          setQueueOpen(false);
        } else {
          closeNowPlaying();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isNowPlayingOpen, queueOpen, closeNowPlaying]);

  const upcomingTracks = useMemo(
    () =>
      [1, 2, 3, 4, 5].map((offset) => {
        const index = (cur + offset) % TRACKS.length;
        return { track: TRACKS[index], index };
      }),
    [cur],
  );

  if (!isNowPlayingOpen) return null;

  const likeColor = isLiked ? (dk ? '#38bdf8' : '#0284c7') : txtSub;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartY.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const deltaY = endY - touchStartY.current;
    if (deltaY > 80) {
      if (queueOpen) setQueueOpen(false);
      else closeNowPlaying();
    } else if (deltaY < -70 && !queueOpen) {
      setQueueOpen(true);
    }
    touchStartY.current = null;
  };

  const coverAnimClass =
    lastChangeDir === 'next'
      ? 'np-cover-next'
      : lastChangeDir === 'prev'
        ? 'np-cover-prev'
        : '';

  return (
    <div
      className={`np-overlay ${dk ? 'theme-dark' : 'theme-light'}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Sada svira: ${curTrack.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeNowPlaying();
      }}
    >
      {/* Nevidljivi SVG: oblik isecanja omota i gradijent svetle ivice stakla */}
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute', pointerEvents: 'none' }}>
        <defs>
          <clipPath id="npWaveClip" clipPathUnits="objectBoundingBox">
            <path d={WAVE_CLIP} />
          </clipPath>
          <linearGradient id="npEdgeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".18" />
            <stop offset=".5" stopColor="#ffffff" stopOpacity=".78" />
            <stop offset="1" stopColor="#ffffff" stopOpacity=".3" />
          </linearGradient>
        </defs>
      </svg>

      {/* Ambijentalni sjaj u pozadini */}
      <div aria-hidden="true" className="np-bg-layer">
        <div
          className="np-bg-orb np-bg-orb-1"
          style={{
            background: dk ? '#0b3b75' : '#38bdf8',
            opacity: dk ? 0.36 : 0.42,
          }}
        />
        <div
          className="np-bg-orb np-bg-orb-2"
          style={{
            background: curTrack.bg,
            opacity: dk ? 0.4 : 0.34,
          }}
        />
      </div>

      <div
        className="np-shell"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="np-header">
          <button
            ref={closeBtnRef}
            type="button"
            className="btn np-glass-btn"
            aria-label="Zatvori prošireni plejer"
            onClick={closeNowPlaying}
            style={{ color: txtMain }}
          >
            <svg className="ico" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '1.8px',
              color: txtSub,
            }}
          >
            {queueOpen ? 'SLEDEĆE PESME' : 'SADA SVIRA'}
          </span>

          <button
            type="button"
            className="btn np-glass-btn"
            aria-label="Dodaj u omiljene"
            onClick={toggleLike}
            style={{ color: likeColor }}
          >
            <svg className="ico" width="20" height="20" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 21s-8-5.3-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.7-8 11-8 11z" />
            </svg>
          </button>
        </div>

        <div className="np-grid">
          <section className="np-hero-card">
            {/* Zamućena kopija omota: daje staklu boju omota ispod krive */}
            <div aria-hidden="true" className="np-frost" style={{ background: curTrack.bg }} />
            <div className="np-cover-wrap">
              <div className="np-cover-shadow">
                {/* Isecanje je na statičnom omotaču, a animacija na slici unutra, pa kriva ostaje na mestu */}
                <div className="np-cover-clip">
                  <div
                    key={`art-${trackChangeSeq}`}
                    className={`np-cover-art ${coverAnimClass}`}
                    style={{ background: curTrack.bg }}
                  />
                </div>
              </div>
              <svg className="np-edge" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path className="np-edge-glow" d={WAVE_EDGE} />
                <path className="np-edge-line" d={WAVE_EDGE} />
              </svg>
            </div>

            <div className="np-card-panel">
              <div className="np-meta-row">
                <div style={{ minWidth: 0, textAlign: 'center', width: '100%' }}>
                  <h2
                    key={`title-${trackChangeSeq}`}
                    className={`np-title ${coverAnimClass}`}
                    style={{ color: txtMain }}
                  >
                    {curTrack.title}
                  </h2>
                  <div style={{ fontSize: 15, color: txtSub, marginTop: 4 }}>
                    {curTrack.artist}
                  </div>
                </div>
              </div>

              <div className="np-controls-wrap">
                <PlayerControls variant="modal" />
              </div>

              <button
                type="button"
                className="btn np-mobile-queue-trigger"
                aria-expanded={queueOpen}
                onClick={() => setQueueOpen(true)}
                style={{ color: txtMain }}
              >
                <svg className="ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 15l-6-6-6 6" />
                </svg>
                <span>Sledeće pesme</span>
              </button>
            </div>
          </section>

          <aside
            className={`np-queue-card ${queueOpen ? 'is-open' : ''}`}
            aria-label="Sledeće pesme"
          >
            <div className="np-queue-header">
              <button
                type="button"
                className="btn np-queue-close-mobile"
                aria-label="Spusti listu sledećih pesama"
                onClick={() => setQueueOpen(false)}
                style={{ color: txtMain }}
              >
                <svg className="ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <h3
                style={{
                  margin: 0,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 17,
                  fontWeight: 700,
                  color: txtMain,
                }}
              >
                Sledeće pesme
              </h3>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: txtSub }}>
                {upcomingTracks.length} u redu
              </span>
            </div>

            <div className="np-queue-list">
              {upcomingTracks.map(({ track, index }) => (
                <TrackRow
                  key={track.id}
                  track={track}
                  index={index}
                  isActive={cur === index}
                  isLiked={!!likedMap[index]}
                  dk={dk}
                  txtMain={txtMain}
                  txtSub={txtSub}
                  onPlay={(i) => pickTrack(i, 'next')}
                  onToggleLike={toggleLikeTrack}
                />
              ))}
            </div>

            <div className="np-queue-mini-player">
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 10,
                  background: curTrack.bg,
                  border: '1px solid rgba(255,255,255,.35)',
                  flexShrink: 0,
                }}
              />
              <div style={{ minWidth: 0, flex: 1 }}>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 14,
                    color: txtMain,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {curTrack.title}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: txtSub,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {curTrack.artist}
                </div>
              </div>
              <button
                type="button"
                className="btn np-mini-play-btn"
                aria-label="Pusti ili pauziraj"
                onClick={togglePlay}
              >
                {playing ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
