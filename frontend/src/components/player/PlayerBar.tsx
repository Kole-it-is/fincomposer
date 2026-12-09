import React from 'react';
import { usePlayer } from '../../context/PlayerContext';
import { buildGearPath, formatTime } from '../../utils/playback';

const playGearPath = buildGearPath(24, 24, 8, 22.5, 18.2);

export default function PlayerBar() {
  const {
    curTrack,
    playing,
    t,
    vol,
    muted,
    shuffle,
    repeat,
    isLiked,
    togglePlay,
    handlePrev,
    handleNext,
    toggleShuffle,
    cycleRepeat,
    toggleLike,
    seek,
    setVolume,
    toggleMute,
    dk,
    txtMain,
    txtSub,
    accentColor,
  } = usePlayer();

  const effectiveVol = muted ? 0 : vol;
  const pct = Math.min(100, (t / curTrack.sec) * 100);
  const likeColor = isLiked ? (dk ? '#38bdf8' : '#1d74b8') : txtSub;
  const shuffleColor = shuffle ? '#38bdf8' : txtSub;
  const repeatColor = repeat === 'off' ? txtSub : '#38bdf8';

  const getPos = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  };

  const capture = (e: React.PointerEvent<HTMLDivElement>) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore in test environments
    }
  };

  return (
    <div className="glass-player player-bar in" style={{ '--e': '.5s' } as React.CSSProperties}>
      <div className="player-track">
        <div
          className={`cover-spin ${playing ? 'on' : ''}`}
          style={{ flex: '0 0 48px', height: 48, borderRadius: 12, background: curTrack.bg, border: '1px solid rgba(255,255,255,.45)' }}
        />
        <div style={{ minWidth: 0, flex: '0 1 auto', maxWidth: 200 }}>
          <div style={{ fontWeight: 700, fontSize: 14.5, color: txtMain, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {curTrack.title}
          </div>
          <div style={{ color: txtSub, fontSize: 12.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {curTrack.artist}
          </div>
        </div>
        <button
          type="button"
          className="btn"
          aria-label="Dodaj u omiljene"
          onClick={toggleLike}
          style={{ width: 36, height: 36, border: 0, borderRadius: '50%', background: 'transparent', cursor: 'pointer', color: likeColor, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 36px' }}
        >
          <svg className="ico" width="19" height="19" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M12 21s-8-5.3-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.7-8 11-8 11z" />
          </svg>
        </button>
      </div>

      <div className="player-center">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: txtMain }}>
          <button
            type="button"
            className="btn"
            aria-label="Nasumično reprodukovanje"
            onClick={toggleShuffle}
            style={{ position: 'relative', width: 34, height: 34, border: 0, borderRadius: '50%', background: 'transparent', cursor: 'pointer', color: shuffleColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <svg className="ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
            </svg>
            {shuffle && <span className="dot-pulse" style={{ position: 'absolute', bottom: 2, width: 4, height: 4, borderRadius: '50%', background: accentColor }} />}
          </button>

          <button
            type="button"
            className="btn"
            aria-label="Prethodna pesma"
            onClick={handlePrev}
            style={{ width: 36, height: 36, border: 0, borderRadius: '50%', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <svg className="ico" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6 5h2v14H6zM20 5v14L9 12z" />
            </svg>
          </button>

          <button
            type="button"
            className={`btn pbtn ${playing ? 'on' : ''}`}
            aria-label="Pusti ili pauziraj"
            onClick={togglePlay}
            style={{ position: 'relative', width: 54, height: 54, border: 0, borderRadius: '50%', background: 'transparent', cursor: 'pointer', color: '#ffffff' }}
          >
            <svg width="54" height="54" viewBox="0 0 48 48" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="gp" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset=".55" stopColor="#94a3b8" />
                  <stop offset="1" stopColor="#e2e8f0" />
                </linearGradient>
                <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#4b83c3" />
                  <stop offset="1" stopColor="#2b4c8c" />
                </linearGradient>
              </defs>
              <g className="gs">
                <path d={playGearPath} fill="url(#gp)" fillOpacity=".78" stroke="rgba(100,116,139,.45)" strokeWidth=".6" strokeLinejoin="round" />
              </g>
              <circle cx="24" cy="24" r="14.5" fill="url(#gd)" stroke="#7dd3fc" strokeOpacity=".9" strokeWidth="1.4" />
            </svg>
            <span className="ico" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              {playing ? (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
                </svg>
              ) : (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </span>
          </button>

          <button
            type="button"
            className="btn"
            aria-label="Sledeća pesma"
            onClick={handleNext}
            style={{ width: 36, height: 36, border: 0, borderRadius: '50%', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <svg className="ico" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M16 5h2v14h-2zM4 5v14l11-7z" />
            </svg>
          </button>

          <button
            type="button"
            className="btn"
            aria-label="Ponavljanje"
            onClick={cycleRepeat}
            style={{ position: 'relative', width: 34, height: 34, border: 0, borderRadius: '50%', background: 'transparent', cursor: 'pointer', color: repeatColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <svg className="ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M17 1l4 4-4 4" />
              <path d="M3 11V9a4 4 0 014-4h14" />
              <path d="M7 23l-4-4 4-4" />
              <path d="M21 13v2a4 4 0 01-4 4H3" />
            </svg>
            {repeat === 'one' && (
              <span style={{ position: 'absolute', top: 2, right: 2, fontSize: 9, fontWeight: 800, lineHeight: 1, padding: '1px 3px', borderRadius: 999, background: '#38bdf8', color: '#06202c' }}>
                1
              </span>
            )}
            {repeat === 'all' && <span className="dot-pulse" style={{ position: 'absolute', bottom: 2, width: 4, height: 4, borderRadius: '50%', background: accentColor }} />}
          </button>
        </div>

        <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, color: txtSub, fontSize: 11.5, fontVariantNumeric: 'tabular-nums' }}>
          <span>{formatTime(t)}</span>
          <div
            className="seek"
            role="slider"
            aria-label="Pozicija u pesmi"
            aria-valuenow={Math.round(t)}
            aria-valuemax={curTrack.sec}
            tabIndex={0}
            onPointerDown={(e) => {
              capture(e);
              seek(getPos(e) * curTrack.sec);
            }}
            onPointerMove={(e) => {
              if (e.buttons === 1) seek(getPos(e) * curTrack.sec);
            }}
            style={{ flex: 1 }}
          >
            <div className="trk">
              <div style={{ width: `${pct}%`, height: '100%', borderRadius: 4, background: 'linear-gradient(90deg, #38bdf8, #2563eb)' }} />
              <span className="knob" style={{ left: `${pct}%` }} />
            </div>
          </div>
          <span>{formatTime(curTrack.sec)}</span>
        </div>
      </div>

      <div className="player-right" style={{ color: txtSub }}>
        <span className={`eq ${playing ? 'on' : ''}`} aria-hidden="true">
          <i style={{ '--d': '0s' } as React.CSSProperties} />
          <i style={{ '--d': '.15s' } as React.CSSProperties} />
          <i style={{ '--d': '.3s' } as React.CSSProperties} />
          <i style={{ '--d': '.1s' } as React.CSSProperties} />
          <i style={{ '--d': '.25s' } as React.CSSProperties} />
        </span>
        <button
          type="button"
          className="btn"
          aria-label="Isključi ili uključi zvuk"
          onClick={toggleMute}
          style={{ width: 34, height: 34, border: 0, borderRadius: '50%', background: 'transparent', cursor: 'pointer', color: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <svg className="ico" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9z" />
            <path d={effectiveVol === 0 ? 'M16 9l5 6M21 9l-5 6' : 'M16 9a4 4 0 010 6'} />
          </svg>
        </button>
        <div
          className="seek"
          role="slider"
          aria-label="Jačina zvuka"
          aria-valuenow={Math.round(effectiveVol * 100)}
          aria-valuemax={100}
          tabIndex={0}
          onPointerDown={(e) => {
            capture(e);
            setVolume(getPos(e));
          }}
          onPointerMove={(e) => {
            if (e.buttons === 1) setVolume(getPos(e));
          }}
          style={{ width: 90 }}
        >
          <div className="trk">
            <div style={{ width: `${effectiveVol * 100}%`, height: '100%', borderRadius: 4, background: 'linear-gradient(90deg, #38bdf8, #2563eb)' }} />
            <span className="knob" style={{ left: `${effectiveVol * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
