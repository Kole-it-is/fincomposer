import { useNavigate } from 'react-router-dom';
import { usePlayer } from '../../context/PlayerContext';
import Logo from './Logo';

export default function Header() {
  const { dk, txtMain, toggleTheme, setMoodMsg } = usePlayer();
  const navigate = useNavigate();
  const themeLabel = dk ? 'Prebaci na svetlu temu' : 'Prebaci na tamnu temu';

  return (
    <header className="in" style={{ '--e': '.1s', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '2px 4px' } as React.CSSProperties}>
      <Logo />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button
          type="button"
          className="btn glass"
          aria-label={themeLabel}
          title={themeLabel}
          onClick={toggleTheme}
          style={{ width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', color: txtMain, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {dk ? (
            <svg className="ico" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
          ) : (
            <svg className="ico" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          )}
        </button>

        <button
          type="button"
          className="btn glass"
          aria-label="Obaveštenja"
          onClick={() => {
            navigate('/');
            setMoodMsg('Nema novih obaveštenja.');
          }}
          style={{ position: 'relative', width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', color: txtMain, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <svg className="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 17V11a6 6 0 1112 0v6l1.5 2h-15zM10 21h4" />
          </svg>
          <span className="dot-pulse" style={{ position: 'absolute', top: 8, right: 9, width: 7, height: 7, borderRadius: '50%', background: '#38bdf8' }} />
        </button>

        <button
          type="button"
          className="btn glass"
          aria-label="Korisnički profil"
          onClick={() => navigate('/profile')}
          style={{ width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', color: txtMain, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <svg className="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0116 0" />
          </svg>
        </button>
      </div>
    </header>
  );
}
