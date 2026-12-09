import { NavLink } from 'react-router-dom';
import { usePlayer } from '../../context/PlayerContext';
import { NAV_ITEMS } from '../../data/mock';

export default function MobileNav() {
  const { dk, txtSub } = usePlayer();

  return (
    <nav className="glass-player mobile-nav" aria-label="Mobilna navigacija">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.id}
          to={item.to}
          end={item.to === '/'}
          className="btn"
          aria-label={item.label}
          style={({ isActive }) => ({
            flex: 1,
            height: 48,
            border: 0,
            borderRadius: 14,
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 3,
            fontSize: 11,
            fontWeight: 600,
            textDecoration: 'none',
            ...(isActive
              ? { color: dk ? '#7dd3fc' : '#0284c7', background: 'rgba(56,189,248,.16)' }
              : { background: 'transparent', color: txtSub }),
          })}
        >
          <svg className="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={item.d} />
          </svg>
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
