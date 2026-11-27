import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { buildVoiceMap, englishVoices, loadVoices, speechSupported, type ClassifiedVoice, type VoiceMap } from '../lib/speech';

export interface VoiceState {
  supported: boolean;
  loading: boolean;
  voices: ClassifiedVoice[];
  voiceMap: VoiceMap;
  hasUS: boolean;
  hasUK: boolean;
  reload: () => void;
}

const EMPTY_MAP: VoiceMap = { 'us-female': undefined, 'us-male': undefined, 'uk-female': undefined, 'uk-male': undefined };

const VoiceContext = createContext<VoiceState>({
  supported: false,
  loading: true,
  voices: [],
  voiceMap: EMPTY_MAP,
  hasUS: false,
  hasUK: false,
  reload: () => undefined,
});

export function VoiceProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<SpeechSynthesisVoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    loadVoices().then((v) => {
      if (!active) return;
      setRaw(v);
      setLoading(false);
    });
    const handler = () => {
      if (speechSupported()) setRaw(window.speechSynthesis.getVoices());
    };
    if (speechSupported()) window.speechSynthesis.addEventListener('voiceschanged', handler);
    return () => {
      active = false;
      if (speechSupported()) window.speechSynthesis.removeEventListener('voiceschanged', handler);
    };
  }, [tick]);

  const value = useMemo<VoiceState>(() => {
    const voices = englishVoices(raw);
    return {
      supported: speechSupported(),
      loading,
      voices,
      voiceMap: buildVoiceMap(raw),
      hasUS: voices.some((v) => v.accent === 'us'),
      hasUK: voices.some((v) => v.accent === 'uk'),
      reload: () => setTick((t) => t + 1),
    };
  }, [raw, loading]);

  return <VoiceContext.Provider value={value}>{children}</VoiceContext.Provider>;
}

export function useVoices(): VoiceState {
  return useContext(VoiceContext);
}
