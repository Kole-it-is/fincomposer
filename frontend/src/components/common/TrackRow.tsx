import type { Track } from '../../types';
import { formatTime } from '../../utils/playback';

interface TrackRowProps {
  track: Track;
  index: number;
  isActive: boolean;
  isLiked: boolean;
  dk: boolean;
  txtMain: string;
  txtSub: string;
  onPlay: (index: number) => void;
  onToggleLike: (index: number) => void;
}

export default function TrackRow({
  track,
  index,
  isActive,
  isLiked,
  dk,
  txtMain,
  txtSub,
  onPlay,
  onToggleLike,
}: TrackRowProps) {
  const activeBg = isActive
    ? dk
      ? 'rgba(56,189,248,.16)'
      : 'rgba(56,189,248,.22)'
    : dk
      ? 'rgba(255,255,255,.04)'
      : 'rgba(255,255,255,.22)';

  const activeBorder = isActive
    ? '1px solid rgba(56,189,248,.48)'
    : dk
      ? '1px solid rgba(255,255,255,.08)'
      : '1px solid rgba(255,255,255,.5)';

  const likeColor = isLiked ? (dk ? '#38bdf8' : '#1d74b8') : txtSub;

  return (
    <div
      className="track-row"
      style={{
        background: activeBg,
        border: activeBorder,
      }}
    >
      <button
        type="button"
        className="track-row-main"
        onClick={() => onPlay(index)}
        aria-label={`Pusti ${track.title} — ${track.artist}`}
        aria-current={isActive ? 'true' : undefined}
      >
        <div
          className="track-row-cover"
          style={{
            background: track.bg,
            border: '1px solid rgba(255,255,255,.45)',
          }}
        />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div
            style={{
              fontWeight: 700,
              fontSize: 14.5,
              color: isActive ? (dk ? '#e0f2fe' : '#0c4a6e') : txtMain,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {track.title}
          </div>
          <div
            style={{
              fontSize: 12.5,
              color: txtSub,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {track.artist}
          </div>
        </div>
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
        <span
          style={{
            fontSize: 12.5,
            color: txtSub,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {formatTime(track.sec)}
        </span>
        <button
          type="button"
          className="btn"
          aria-label={isLiked ? `Ukloni ${track.title} iz omiljenih` : `Dodaj ${track.title} u omiljene`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleLike(index);
          }}
          style={{
            width: 34,
            height: 34,
            border: 0,
            borderRadius: '50%',
            background: 'transparent',
            cursor: 'pointer',
            color: likeColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            className="ico"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={isLiked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M12 21s-8-5.3-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.7-8 11-8 11z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
