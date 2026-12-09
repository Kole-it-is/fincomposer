import { usePlayer } from '../../context/PlayerContext';
import { MOOD_LIST } from '../../data/mock';
import { buildGearPath, buildSpokesPath } from '../../utils/playback';

const bigGearPath = buildGearPath(100, 100, 8, 94, 74);
const spokesPath = buildSpokesPath();

export default function MoodFlow() {
  const { mood, setMood, handleGenerate, moodMsg, dk, txtMain, txtSub, accentColor } = usePlayer();

  const onStyle = {
    background: 'linear-gradient(135deg, #22b8cf, #0ea5e9)',
    color: '#ffffff',
    border: '1px solid rgba(255,255,255,.45)',
    boxShadow: '0 6px 16px rgba(14,165,233,.28)',
  };
  const offStyle = dk
    ? { background: 'rgba(255,255,255,.07)', color: '#dbe5f3', border: '1px solid rgba(255,255,255,.14)' }
    : { background: 'rgba(255,255,255,.22)', color: '#1e293b', border: '1px solid rgba(255,255,255,.52)' };

  const genBtnStyle = dk
    ? { border: '1px solid rgba(56,189,248,.38)', background: 'rgba(56,189,248,.14)', color: '#e0f2fe' }
    : { border: '1px solid rgba(255,255,255,.58)', background: 'rgba(255,255,255,.24)', color: '#132238', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.65)' };

  return (
    <section className="glass in" style={{ '--e': '.3s', flex: '2 1 280px', padding: 24, borderRadius: 26, overflow: 'hidden' } as React.CSSProperties}>
      <svg width="200" height="200" viewBox="0 0 200 200" aria-hidden="true" style={{ position: 'absolute', right: -36, bottom: -46, opacity: dk ? 0.12 : 0.14, pointerEvents: 'none' }}>
        <path d={bigGearPath} fill="none" stroke="currentColor" strokeWidth="4.5" />
        <circle cx="100" cy="100" r="54" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="100" cy="100" r="17" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d={spokesPath} stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <h2 style={{ margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 19, fontWeight: 700, color: txtMain }}>Mood Flow</h2>
        <span style={{ fontSize: 12.5, fontWeight: 600, color: accentColor }}>● {mood}</span>
      </div>

      <div style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 9 }}>
        {MOOD_LIST.map((m) => (
          <button
            key={m}
            type="button"
            className="btn"
            onClick={() => setMood(m)}
            style={{
              padding: '8px 16px',
              borderRadius: 999,
              fontSize: 13.5,
              fontWeight: 600,
              cursor: 'pointer',
              ...(mood === m ? onStyle : offStyle),
            }}
          >
            {m}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="btn"
        onClick={handleGenerate}
        style={{
          position: 'relative',
          marginTop: 18,
          padding: '10px 22px',
          borderRadius: 999,
          fontWeight: 600,
          fontSize: 14,
          cursor: 'pointer',
          ...genBtnStyle,
        }}
      >
        Generiši plej-listu
      </button>

      <div style={{ position: 'relative', marginTop: 12, fontSize: 13.5, color: txtSub, minHeight: 20 }}>
        {moodMsg}
      </div>
    </section>
  );
}
