import { usePlayer } from '../../context/PlayerContext';
import { COVER_GRADIENTS, MOOD_ART } from '../../data/mock';

export default function HeroCard() {
  const { gen, heroTitle, handlePlayHero, dk, txtMain, txtSub } = usePlayer();
  const heroBg = MOOD_ART[gen];
  const c2 = COVER_GRADIENTS[2];
  const heroGlowOp = dk ? 0.3 : 0.26;
  const heroOverlay = dk
    ? 'linear-gradient(135deg, rgba(6,10,20,.48), rgba(2,4,9,.66))'
    : 'linear-gradient(135deg, rgba(255,255,255,.14), rgba(224,240,255,.04))';

  return (
    <section className="glass in" style={{ '--e': '.2s', flex: '3 1 420px', display: 'flex', alignItems: 'center', overflow: 'hidden', borderRadius: 26 } as React.CSSProperties}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: -40, background: heroBg, filter: 'blur(54px) saturate(1.15)', opacity: heroGlowOp }} />
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: heroOverlay }} />
      <div style={{ position: 'relative', flex: 1, minWidth: 0, padding: 22, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 24 }}>
        <div style={{ position: 'relative', flex: '0 0 156px', height: 156 }}>
          <div aria-hidden="true" style={{ position: 'absolute', left: 14, top: 8, width: 156, height: 156, borderRadius: 20, background: c2, opacity: 0.4 }} />
          <div style={{ position: 'relative', width: 156, height: 156, borderRadius: 20, background: heroBg, border: '1px solid rgba(255,255,255,.55)', boxShadow: '0 12px 26px rgba(15,35,68,.16)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn"
              aria-label="Pusti plej-listu dana"
              onClick={handlePlayHero}
              style={{ width: 52, height: 52, borderRadius: '50%', border: '1px solid rgba(255,255,255,.65)', background: 'rgba(255,255,255,.22)', backdropFilter: 'blur(10px)', cursor: 'pointer', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <svg className="ico" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
        </div>
        <div style={{ flex: '1 1 200px', minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.3px', color: txtSub }}>PLEJ-LISTA DANA</div>
          <h1 style={{ margin: '6px 0 18px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 700, letterSpacing: '-.4px', color: txtMain }}>
            {heroTitle}
          </h1>
          <button
            type="button"
            className="btn"
            onClick={handlePlayHero}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              padding: '11px 24px',
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,.5)',
              background: 'linear-gradient(135deg, #2596be, #1d4ed8)',
              color: '#ffffff',
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(37, 150, 190, .28)',
            }}
          >
            <svg className="ico" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
            Pusti
          </button>
        </div>
      </div>
    </section>
  );
}
