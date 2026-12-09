import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from './App';
import { PlayerProvider } from './context/PlayerContext';

describe('FINComposer Home', () => {
  it('renders home page sections and navigation', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <PlayerProvider>
          <App />
        </PlayerProvider>
      </MemoryRouter>,
    );

    expect(screen.getByText('Mood Flow')).toBeInTheDocument();
    expect(screen.getByText('Nedavne plej-liste')).toBeInTheDocument();
    expect(screen.getByText('Jutarnji ritam za tebe')).toBeInTheDocument();
  });
});
