import { useEffect, useRef, useState } from 'react';
import { useVoices } from '../context/VoiceContext';
import { ScriptPlayer } from '../lib/speech';
import type { ListeningScript } from '../types';

export interface ListeningPlayerProps {
  script: ListeningScript;
  playsUsed: number;
  /** null = unlimited */
  maxPlays: number | null;
  onPlayStarted: () => void;
  rateMultiplier: number;
  showTranscript: boolean;
}

export function ListeningPlayer({ script, playsUsed, maxPlays, onPlayStarted, rateMultiplier, showTranscript }: ListeningPlayerProps) {
  const { voiceMap, supported, hasUS, hasUK, loading } = useVoices();
  const [status, setStatus] = useState<'idle' | 'playing' | 'done'>('idle');
  const [line, setLine] = useState(-1);
  const [error, setError] = useState<string | null>(null);
  const playerRef = useRef<ScriptPlayer | null>(null);

  useEffect(() => {
    // Stop any audio when the script changes or the component unmounts.
    return () => {
      playerRef.current?.stop();
      playerRef.current = null;
    };
  }, [script.id]);

  useEffect(() => {
    setStatus('idle');
    setLine(-1);
    setError(null);
  }, [script.id]);

  const remaining = maxPlays === null ? null : Math.max(0, maxPlays - playsUsed);
  const canPlay = supported && status !== 'playing' && (remaining === null || remaining > 0);

  const play = () => {
    if (!canPlay) return;
    setError(null);
    onPlayStarted();
    const player = new ScriptPlayer(script, voiceMap, rateMultiplier);
    playerRef.current = player;
    setStatus('playing');
    setLine(0);
    player.play({
      onLine: (i) => setLine(i),
      onEnd: () => {
        setStatus('done');
        setLine(-1);
      },
      onError: (msg) => setError(msg),
    });
  };

  const stop = () => {
    playerRef.current?.stop();
    setStatus('done');
    setLine(-1);
  };

  return (
    <div className="player">
      <p className="muted" style={{ marginBottom: 0 }}>
        <strong style={{ color: 'var(--navy)' }}>Context:</strong> {script.context}
      </p>
      {!supported && (
        <div className="notice bad">This browser does not support speech synthesis. Use Chrome, Edge or Safari to hear the audio.</div>
      )}
      {supported && !loading && !hasUS && !hasUK && (
        <div className="notice warn">
          No English voices were detected. The audio will use the browser default voice, which may not be English.
        </div>
      )}
      <div className="row">
        {status === 'playing' ? (
          <button type="button" className="btn secondary" onClick={stop}>
            ■ Stop
          </button>
        ) : (
          <button type="button" className="btn primary" onClick={play} disabled={!canPlay}>
            ▶ {status === 'done' ? 'Play again' : 'Play audio'}
          </button>
        )}
        <span className={`eq ${status === 'playing' ? '' : 'idle'}`} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </span>
        <span className="small muted">
          {status === 'playing' && line >= 0
            ? `Playing · turn ${line + 1} of ${script.lines.length}`
            : status === 'done'
              ? 'Playback finished'
              : 'Ready'}
        </span>
        <span className="badge neutral">
          {remaining === null ? 'Unlimited plays' : `${remaining} of ${maxPlays} play${maxPlays === 1 ? '' : 's'} left`}
        </span>
      </div>
      {error && <div className="notice warn">{error}</div>}
      {showTranscript && (
        <div className="transcript">
          <strong>Transcript</strong>
          {script.lines.map((l, i) => (
            <div className="line" key={i}>
              <b>{l.speaker}:</b> {l.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
