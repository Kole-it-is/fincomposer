import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from '../../App';
import { PlayerProvider } from '../../context/PlayerContext';

function renderApp() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <PlayerProvider>
        <App />
      </PlayerProvider>
    </MemoryRouter>,
  );
}

describe('NowPlayingModal', () => {
  it('opens when clicking cover/title on PlayerBar and closes via button', () => {
    renderApp();

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Otvori prošireni plejer/i }));
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    fireEvent.click(screen.getByRole('button', { name: 'Zatvori prošireni plejer' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes when pressing Escape', () => {
    renderApp();

    fireEvent.click(screen.getByRole('button', { name: /Otvori prošireni plejer/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders the curved glass cover (clip path and edge) while open', () => {
    renderApp();
    fireEvent.click(screen.getByRole('button', { name: /Otvori prošireni plejer/i }));

    expect(document.getElementById('npWaveClip')).not.toBeNull();
    expect(document.querySelector('.np-cover-clip')).not.toBeNull();
    expect(document.querySelector('.np-edge-line')).not.toBeNull();
  });
});
