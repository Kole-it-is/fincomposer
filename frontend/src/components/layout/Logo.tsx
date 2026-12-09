import { usePlayer } from '../../context/PlayerContext';
import { buildGearPath } from '../../utils/playback';

const logoGearPath = buildGearPath(24, 24, 8, 22.5, 18.2);

export default function Logo() {
  const { finColor, txtMain } = usePlayer();
  return (
    <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'default' }}>
      <svg width="44" height="44" viewBox="0 0 48 48" role="img" aria-label="FINComposer logo">
        <defs>
          <linearGradient id="gm" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f1f5f9" />
            <stop offset=".55" stopColor="#8b98a6" />
            <stop offset="1" stopColor="#cfd8e3" />
          </linearGradient>
          <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#38bdf8" />
            <stop offset="1" stopColor="#7dd3fc" />
          </linearGradient>
        </defs>
        <g className="gear">
          <path d={logoGearPath} fill="url(#gm)" />
        </g>
        <circle cx="24" cy="24" r="14" fill="#0f233a" stroke="#38bdf8" strokeWidth="1.6" />
        <rect className="bar" style={{ '--d': '0s' } as React.CSSProperties} x="14.9" y="20.5" width="2.2" height="7" rx="1.1" fill="url(#gb)" />
        <rect className="bar" style={{ '--d': '.1s' } as React.CSSProperties} x="19" y="17.5" width="2.2" height="13" rx="1.1" fill="#7dd3fc" />
        <rect className="bar" style={{ '--d': '.2s' } as React.CSSProperties} x="22.9" y="14.5" width="2.2" height="19" rx="1.1" fill="url(#gb)" />
        <rect className="bar" style={{ '--d': '.3s' } as React.CSSProperties} x="26.8" y="18.5" width="2.2" height="11" rx="1.1" fill="#7dd3fc" />
        <rect className="bar" style={{ '--d': '.4s' } as React.CSSProperties} x="30.9" y="21" width="2.2" height="6" rx="1.1" fill="url(#gb)" />
      </svg>
      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 25, letterSpacing: '-.4px' }}>
        <span style={{ fontWeight: 800, color: finColor }}>FIN</span>
        <span style={{ fontWeight: 400, color: txtMain, letterSpacing: '.1px' }}>Composer</span>
      </div>
    </div>
  );
}
