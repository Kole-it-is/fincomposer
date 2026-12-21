import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { usePlayer } from '../../context/PlayerContext';
import Header from './Header';
import MobileNav from './MobileNav';
import Sidebar from './Sidebar';
import NowPlayingModal from '../player/NowPlayingModal';
import PlayerBar from '../player/PlayerBar';

export default function Layout() {
  const { dk } = usePlayer();
  const [rail, setRail] = useState(false);

  return (
    <div className={`app-shell ${dk ? 'theme-dark' : 'theme-light'}`}>
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: -140,
          bottom: -120,
          width: 480,
          height: 480,
          borderRadius: '50%',
          pointerEvents: 'none',
          background: dk ? '#0c2a54' : '#0ea5e9',
          filter: dk ? 'blur(130px)' : 'blur(100px)',
          opacity: dk ? 0.32 : 0.48,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          right: -110,
          top: -110,
          width: 460,
          height: 460,
          borderRadius: '50%',
          pointerEvents: 'none',
          background: dk ? '#0a3668' : '#3b82f6',
          filter: dk ? 'blur(135px)' : 'blur(105px)',
          opacity: dk ? 0.26 : 0.44,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '40%',
          top: '10%',
          width: 440,
          height: 440,
          borderRadius: '50%',
          pointerEvents: 'none',
          background: dk ? '#071936' : '#818cf8',
          filter: dk ? 'blur(140px)' : 'blur(110px)',
          opacity: dk ? 0.16 : 0.38,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          right: '6%',
          bottom: -110,
          width: 420,
          height: 360,
          borderRadius: '50%',
          pointerEvents: 'none',
          background: dk ? '#0369a1' : '#38bdf8',
          filter: dk ? 'blur(130px)' : 'blur(105px)',
          opacity: dk ? 0.2 : 0.44,
        }}
      />

      <Sidebar rail={rail} toggleMenu={() => setRail((r) => !r)} />

      <main className="main-col">
        <Header />
        <Outlet />
        <PlayerBar />
      </main>

      <MobileNav />
      <NowPlayingModal />
    </div>
  );
}
