import { usePlayer } from '../../context/PlayerContext';
import { PLAYLISTS, TRACKS } from '../../data/mock';
import { formatTime } from '../../utils/playback';

export default function PlaylistGrid() {
  const { all, toggleAll, pl, setPl, cur, pickTrack, dk, txtMain, txtSub, accentColor } = usePlayer();

  const closeBtnStyle = dk
    ? { background: 'rgba(255,255,255,.08)', color: '#cbd5e1' }
    : { background: 'rgba(19,34,56,.07)', color: '#334155' };

  const panelRows =
    pl < 0
      ? []
      : [0, 1, 2, 3].map((k) => {
          const i = (pl + k) % TRACKS.length;
          return { ...TRACKS[i], idx: i, dur: formatTime(TRACKS[i].sec) };
        });

  return (
    <section className="in" style={{ '--e': '.4s' } as React.CSSProperties} aria-label="Nedavne plej-liste">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '0 4px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1, minWidth: 0, marginRight: 16 }}>
          <h2 style={{ margin: 0, whiteSpace: 'nowrap', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 20, fontWeight: 700, letterSpacing: '-.3px', color: txtMain }}>
            Nedavne plej-liste
          </h2>
          <span
            aria-hidden="true"
            style={{
              flex: 1,
              maxWidth: 240,
              minWidth: 60,
              height: 2,
              borderRadius: 2,
              background: 'linear-gradient(90deg, #38bdf8 0%, rgba(56,189,248,.45) 60%, transparent 100%)',
            }}
          />
        </div>
        <button
          type="button"
          className="btn"
          onClick={toggleAll}
          style={{ border: 0, background: 'transparent', color: accentColor, fontSize: 14, fontWeight: 600, cursor: 'pointer', padding: '6px 10px', borderRadius: 999 }}
        >
          {all ? 'Skupi' : 'Vidi sve'}
        </button>
      </div>

      <div className="row" style={{ display: 'flex', flexWrap: all ? 'wrap' : 'nowrap', gap: 16, overflowX: 'auto', padding: '2px 2px 14px' }}>
        {PLAYLISTS.map((l, i) => (
          <button
            key={l.name}
            type="button"
            onClick={() => {
              setPl(i);
              pickTrack(i);
            }}
            className="card-surface"
            style={{ flex: '0 0 162px', borderRadius: 20, padding: 10, cursor: 'pointer', textAlign: 'left', color: 'inherit' }}
          >
            <div style={{ aspectRatio: '1/1', borderRadius: 14, overflow: 'hidden', position: 'relative' }}>
              <div style={{ width: '100%', height: '100%', background: l.bg }} />
              <span aria-hidden="true" style={{ position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: '50%', background: 'rgba(15,23,42,.38)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
            <div style={{ margin: '10px 2px 2px', fontSize: 14.5, fontWeight: 700, color: txtMain, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {l.name}
            </div>
            <div style={{ margin: '0 2px', fontSize: 12.5, color: txtSub }}>{l.count}</div>
          </button>
        ))}
      </div>

      {pl >= 0 && (
        <div className="glass in" style={{ padding: '16px 20px', borderRadius: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <b style={{ fontSize: 15.5, color: txtMain }}>{PLAYLISTS[pl].name} — pesme</b>
            <button
              type="button"
              className="btn"
              aria-label="Zatvori listu pesama"
              onClick={() => setPl(-1)}
              style={{ width: 30, height: 30, border: 0, borderRadius: '50%', cursor: 'pointer', ...closeBtnStyle }}
            >
              ✕
            </button>
          </div>
          {panelRows.map((row) => {
            const active = cur === row.idx;
            const rowStyle = active
              ? { background: 'rgba(56,189,248,.16)', color: dk ? '#ffffff' : '#0c4a6e' }
              : { background: 'transparent', color: txtMain };
            return (
              <button
                key={row.title}
                type="button"
                className="btn"
                onClick={() => pickTrack(row.idx)}
                style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', border: 0, borderRadius: 12, cursor: 'pointer', fontSize: 14, ...rowStyle }}
              >
                <span style={{ fontWeight: 600 }}>
                  {row.title} <span style={{ color: txtSub, fontWeight: 400 }}>— {row.artist}</span>
                </span>
                <span style={{ color: txtSub, fontVariantNumeric: 'tabular-nums' }}>{row.dur}</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
