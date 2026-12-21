import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { PlayerProvider } from '../context/PlayerContext';
import LibraryPage from './LibraryPage';

function renderLibrary() {
  return render(
    <MemoryRouter initialEntries={['/library']}>
      <PlayerProvider>
        <LibraryPage />
      </PlayerProvider>
    </MemoryRouter>,
  );
}

describe('LibraryPage', () => {
  it('renders favorite tracks and count initially', () => {
    renderLibrary();

    expect(screen.getByText('2 omiljene pesme')).toBeInTheDocument();
    expect(screen.getByText('Zlatni sat')).toBeInTheDocument();
    expect(screen.getByText('Tihi grad')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Moje plej-liste/i })).toHaveTextContent(/uskoro/i);
  });

  it('plays a track when clicking its row', () => {
    renderLibrary();

    const secondTrackBtn = screen.getByRole('button', { name: /Pusti Tihi grad/i });
    fireEvent.click(secondTrackBtn);

    expect(secondTrackBtn).toHaveAttribute('aria-current', 'true');
  });

  it('shows empty state when all favorite tracks are removed', () => {
    renderLibrary();

    fireEvent.click(screen.getByRole('button', { name: /Ukloni Zlatni sat iz omiljenih/i }));
    fireEvent.click(screen.getByRole('button', { name: /Ukloni Tihi grad iz omiljenih/i }));

    expect(screen.getByText('0 omiljenih pesama')).toBeInTheDocument();
    expect(screen.getByText('Još nemaš omiljenih pesama')).toBeInTheDocument();
  });
});
