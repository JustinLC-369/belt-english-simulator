import { useState } from 'react';
import { useVoices } from '../context/VoiceContext';
import { speakTest } from '../lib/speech';
import type { VoiceProfile } from '../types';

const PROFILE_LABEL: Record<VoiceProfile, string> = {
  'us-female': 'US English · female',
  'us-male': 'US English · male',
  'uk-female': 'UK English · female',
  'uk-male': 'UK English · male',
};

const TEST_SENTENCES: Record<VoiceProfile, string> = {
  'us-female': 'Good morning. This is a test of the American female voice for the listening section.',
  'us-male': 'Hello, this is a test of the American male voice. Please confirm that you can hear it clearly.',
  'uk-female': 'Good afternoon. This is a test of the British female voice for the listening section.',
  'uk-male': 'Hello there. This is a test of the British male voice. Can you hear it clearly?',
};

export function AudioCheck({ rateMultiplier, onResult }: { rateMultiplier: number; onResult?: (ok: boolean) => void }) {
  const { supported, loading, voices, voiceMap, hasUS, hasUK, reload } = useVoices();
  const [playing, setPlaying] = useState<VoiceProfile | null>(null);
  const [heard, setHeard] = useState<boolean | null>(null);

  const test = async (profile: VoiceProfile) => {
    setPlaying(profile);
    await speakTest(voiceMap[profile], TEST_SENTENCES[profile], rateMultiplier);
    setPlaying(null);
  };

  const confirm = (ok: boolean) => {
    setHeard(ok);
    onResult?.(ok);
  };

  return (
    <div className="stack">
      <h3>Audio check</h3>
      {!supported && (
        <div className="notice bad">
          Speech synthesis is not available in this browser, so listening audio cannot be played. Please use a recent
          version of Chrome, Edge or Safari.
        </div>
      )}
      {supported && loading && <p className="muted">Detecting voices…</p>}
      {supported && !loading && (
        <>
          <div className="row" style={{ gap: '0.5rem' }}>
            <span className={`badge ${voices.length > 0 ? 'good' : 'bad'}`}>{voices.length} English voice(s) found</span>
            <span className={`badge ${hasUS ? 'good' : 'warn'}`}>{hasUS ? 'US accent available' : 'No US voice'}</span>
            <span className={`badge ${hasUK ? 'good' : 'warn'}`}>{hasUK ? 'UK accent available' : 'No UK voice'}</span>
            <button type="button" className="btn ghost sm" onClick={reload}>
              Re-detect
            </button>
          </div>
          {(!hasUS || !hasUK) && voices.length > 0 && (
            <div className="notice warn">
              One accent is missing on this device, so the closest available English voice will be used instead. On
              Windows you can add voices under Settings › Time &amp; language › Speech; Microsoft Edge also provides
              high-quality online voices.
            </div>
          )}
          {voices.length === 0 && (
            <div className="notice bad">
              No English voice is installed. Audio will fall back to the system default voice, which may not be English.
            </div>
          )}
          <div className="grid cols-2">
            {(Object.keys(PROFILE_LABEL) as VoiceProfile[]).map((profile) => (
              <div className="card soft" key={profile}>
                <div className="row between">
                  <div>
                    <strong>{PROFILE_LABEL[profile]}</strong>
                    <div className="small muted">{voiceMap[profile]?.name ?? 'Default system voice'}</div>
                  </div>
                  <button
                    type="button"
                    className="btn secondary sm"
                    disabled={playing !== null}
                    onClick={() => void test(profile)}
                  >
                    {playing === profile ? 'Playing…' : '▶ Test'}
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="row">
            <span>Could you hear the test voices clearly?</span>
            <button type="button" className={`btn sm ${heard === true ? 'primary' : 'secondary'}`} onClick={() => confirm(true)}>
              Yes, audio works
            </button>
            <button type="button" className={`btn sm ${heard === false ? 'danger' : 'secondary'}`} onClick={() => confirm(false)}>
              No, I can&apos;t hear it
            </button>
          </div>
          {heard === false && (
            <div className="notice warn">
              Check your system volume and output device, then press Re-detect and test again. You can still continue, but
              the listening section requires working audio.
            </div>
          )}
        </>
      )}
    </div>
  );
}
