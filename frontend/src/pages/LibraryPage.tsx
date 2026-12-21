import { useState } from 'react';
import TrackRow from '../components/common/TrackRow';
import { usePlayer } from '../context/PlayerContext';

type LibraryTab = 'favorites' | 'playlists';

function formatFavoriteCount(count: number): string {
  if (count === 1) return '1 omiljena pesma';
  if (count >= 2 && count <= 4) return `${count} omiljene pesme`;
  return `${count} omiljenih pesama`;
}

export default function LibraryPage() {
  const [tab, setTab] = useState<LibraryTab>('favorites');
  const {
    likedTracks,
    likedMap,
    cur,
    pickTrack,
    toggleLikeTrack,
    dk,
    txtMain,
    txtSub,
    accentColor,
  } = usePlayer();

  return (
    <section className="glass in library-page" style={{ '--e': '.18s' } as React.CSSProperties} aria-label="Biblioteka">
      <div className="library-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1, minWidth: 0 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(22px, 3vw, 26px)',
              fontWeight: 700,
              letterSpacing: '-.35px',
              color: txtMain,
            }}
          >
            Library
          </h1>
          <span
            aria-hidden="true"
            style={{
              flex: 1,
              maxWidth: 180,
              minWidth: 40,
              height: 2,
              borderRadius: 2,
              background: 'linear-gradient(90deg, #38bdf8 0%, rgba(56,189,248,.45) 60%, transparent 100%)',
            }}
          />
        </div>
        <span
          aria-live="polite"
          style={{
            fontSize: 13.5,
            fontWeight: 600,
            color: accentColor,
            whiteSpace: 'nowrap',
          }}
        >
          {formatFavoriteCount(likedTracks.length)}
        </span>
      </div>

      <div className="library-tabs" role="tablist" aria-label="Sekcije biblioteke">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'favorites'}
          className={`btn tab-btn ${tab === 'favorites' ? 'active' : ''}`}
          onClick={() => setTab('favorites')}
        >
          <span>Omiljene</span>
          <span className="tab-badge">{likedTracks.length}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'playlists'}
          className={`btn tab-btn ${tab === 'playlists' ? 'active' : ''}`}
          onClick={() => setTab('playlists')}
        >
          <span>Moje plej-liste</span>
          <span className="tab-badge soon">uskoro</span>
        </button>
      </div>

      {tab === 'favorites' ? (
        likedTracks.length === 0 ? (
          <div className="library-empty" style={{ color: txtSub }}>
            <svg
              width="38"
              height="38"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              style={{ opacity: 0.7 }}
            >
              <path d="M12 21s-8-5.3-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.7-8 11-8 11z" />
            </svg>
            <div style={{ fontSize: 16, fontWeight: 700, color: txtMain }}>
              Još nemaš omiljenih pesama
            </div>
            <div style={{ fontSize: 13.5 }}>
              Klikni na srce u plejeru da sačuvaš pesme koje voliš.
            </div>
          </div>
        ) : (
          <div className="track-list" role="list" aria-label="Omiljene pesme">
            {likedTracks.map(({ track, index }) => (
              <div key={track.id} role="listitem">
                <TrackRow
                  track={track}
                  index={index}
                  isActive={cur === index}
                  isLiked={!!likedMap[index]}
                  dk={dk}
                  txtMain={txtMain}
                  txtSub={txtSub}
                  onPlay={pickTrack}
                  onToggleLike={toggleLikeTrack}
                />
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="library-empty" style={{ color: txtSub }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: txtMain }}>
            Moje plej-liste — uskoro
          </div>
          <div style={{ fontSize: 13.5 }}>
            U sledećem koraku ovde ćeš praviti, menjati i puštati sopstvene plej-liste.
          </div>
        </div>
      )}
    </section>
  );
}
