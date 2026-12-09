import { NavLink } from 'react-router-dom';
import { usePlayer } from '../../context/PlayerContext';
import { NAV_ITEMS } from '../../data/mock';

interface SidebarProps {
  rail: boolean;
  toggleMenu: () => void;
}

export default function Sidebar({ rail, toggleMenu }: SidebarProps) {
  const { dk, txtSub } = usePlayer();
  const railW = rail ? 204 : 70;
  const lblW = rail ? 124 : 0;
  const lblO = rail ? 1 : 0;

  return (
    <aside
      className="glass rail in"
      style={{
        '--e': '0s',
        zIndex: 2,
        flex: `0 0 ${railW}px`,
        padding: '14px 10px',
        borderRadius: 26,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        overflow: 'hidden',
      } as React.CSSProperties}
    >
      <button
        type="button"
        className="btn"
        aria-label="Otvori ili zatvori meni"
        onClick={toggleMenu}
        style={{
          display: 'flex',
          alignItems: 'center',
          height: 46,
          padding: '0 13px',
          border: 0,
          borderRadius: 14,
          background: 'transparent',
          cursor: 'pointer',
          color: txtSub,
        }}
      >
        <svg className="ico" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <nav aria-label="Glavna navigacija" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.id}
            to={item.to}
            end={item.to === '/'}
            className="btn nav-item"
            aria-label={item.label}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              height: 46,
              padding: '0 13px',
              borderRadius: 14,
              overflow: 'hidden',
              cursor: 'pointer',
              fontSize: 14.5,
              fontWeight: 600,
              textAlign: 'left',
              textDecoration: 'none',
              ...(isActive
                ? dk
                  ? { background: 'rgba(56,189,248,.18)', border: '1px solid rgba(56,189,248,.46)', color: '#e0f2fe', boxShadow: '0 0 18px rgba(56,189,248,.2)' }
                  : { background: 'rgba(56,189,248,.18)', border: '1px solid rgba(56,189,248,.45)', color: '#0369a1', boxShadow: '0 4px 14px rgba(56,189,248,.16)' }
                : { background: 'transparent', border: '1px solid transparent', color: txtSub }),
            })}
          >
            <svg className="ico" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: '0 0 21px' }}>
              <path d={item.d} />
            </svg>
            <span className="lbl" style={{ maxWidth: lblW, opacity: lblO }}>
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
