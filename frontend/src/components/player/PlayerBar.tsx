import React from 'react';
import { usePlayer } from '../../context/PlayerContext';
import PlayerControls from './PlayerControls';

export default function PlayerBar() {
  const {
    curTrack,
    playing,
    isLiked,
    toggleLike,
    openNowPlaying,
    dk,
    txtMain,
    txtSub,
  } = usePlayer();

  const likeColor = isLiked ? (dk ? '#38bdf8' : '#1d74b8') : txtSub;

  return (
    <div className="glass-player player-bar in" style={{ '--e': '.5s' } as React.CSSProperties}>
      <div className="player-track">
        <button
          type="button"
          className="player-open-btn"
          aria-label={`Otvori prošireni plejer za ${curTrack.title}`}
          onClick={(e) => openNowPlaying(e.currentTarget)}
        >
          <div
            className={`cover-spin ${playing ? 'on' : ''}`}
            style={{
              flex: '0 0 48px',
              width: 48,
              height: 48,
              borderRadius: 12,
              background: curTrack.bg,
              border: '1px solid rgba(255,255,255,.45)',
            }}
          />
          <div style={{ minWidth: 0, flex: '0 1 auto', maxWidth: 200, textAlign: 'left' }}>
            <div style={{ fontWeight: 700, fontSize: 14.5, color: txtMain, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {curTrack.title}
            </div>
            <div style={{ color: txtSub, fontSize: 12.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {curTrack.artist}
            </div>
          </div>
        </button>

        <button
          type="button"
          className="btn"
          aria-label="Dodaj u omiljene"
          onClick={toggleLike}
          style={{
            width: 36,
            height: 36,
            border: 0,
            borderRadius: '50%',
            background: 'transparent',
            cursor: 'pointer',
            color: likeColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: '0 0 36px',
          }}
        >
          <svg className="ico" width="19" height="19" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M12 21s-8-5.3-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.7-8 11-8 11z" />
          </svg>
        </button>
      </div>

      <PlayerControls variant="bar" />
    </div>
  );
}
