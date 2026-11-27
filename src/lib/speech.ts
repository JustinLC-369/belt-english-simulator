import type { ListeningScript, VoiceProfile } from '../types';

export type Accent = 'us' | 'uk' | 'other';
export type Gender = 'male' | 'female' | 'unknown';

export interface ClassifiedVoice {
  voice: SpeechSynthesisVoice;
  accent: Accent;
  gender: Gender;
  /** Higher is better quality (natural / online voices first). */
  quality: number;
}

const FEMALE_NAMES = [
  'female', 'woman', 'zira', 'aria', 'jenny', 'michelle', 'ana', 'emma', 'ava', 'sara', 'hazel', 'susan', 'libby',
  'sonia', 'maisie', 'samantha', 'victoria', 'karen', 'moira', 'tessa', 'fiona', 'kate', 'serena', 'allison',
  'nicky', 'joanna', 'salli', 'kimberly', 'kendra', 'ivy', 'amy', 'olivia', 'natasha', 'catherine', 'linda',
  'heather', 'tracy', 'mia', 'abbi', 'bella', 'hollie', 'clara', 'elizabeth', 'nancy', 'monica', 'anna', 'google uk english female', 'google us english',
];
const MALE_NAMES = [
  'male', 'man', 'david', 'mark', 'guy', 'george', 'ryan', 'thomas', 'daniel', 'oliver', 'alex', 'fred', 'tom',
  'arthur', 'james', 'brian', 'christopher', 'eric', 'jacob', 'roger', 'steffan', 'andrew', 'matthew', 'joey',
  'justin', 'kevin', 'william', 'liam', 'noah', 'ethan', 'alfie', 'elliot', 'oliver', 'google uk english male', 'rishi', 'aaron', 'reed',
];

export function classifyVoice(voice: SpeechSynthesisVoice): ClassifiedVoice {
  const lang = (voice.lang || '').toLowerCase().replace('_', '-');
  const name = (voice.name || '').toLowerCase();
  let accent: Accent = 'other';
  if (lang.startsWith('en-us') || name.includes('united states') || name.includes('us english')) accent = 'us';
  else if (lang.startsWith('en-gb') || name.includes('united kingdom') || name.includes('uk english') || name.includes('great britain')) accent = 'uk';

  let gender: Gender = 'unknown';
  if (FEMALE_NAMES.some((n) => name.includes(n))) gender = 'female';
  if (MALE_NAMES.some((n) => name.includes(n)) && gender === 'unknown') gender = 'male';
  // "Google US English" has no gender in the name; it is a female voice.
  if (name === 'google us english') gender = 'female';

  let quality = 0;
  if (name.includes('natural')) quality += 3;
  if (name.includes('online')) quality += 1;
  if (name.includes('google')) quality += 2;
  if (name.includes('premium') || name.includes('enhanced')) quality += 2;
  if (voice.default) quality += 0.5;
  return { voice, accent, gender, quality };
}

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

/** Loads the voices list, waiting for `voiceschanged` when the browser populates it lazily. */
export function loadVoices(timeoutMs = 2500): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (!speechSupported()) {
      resolve([]);
      return;
    }
    const synth = window.speechSynthesis;
    const immediate = synth.getVoices();
    if (immediate.length > 0) {
      resolve(immediate);
      return;
    }
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      synth.removeEventListener('voiceschanged', finish);
      resolve(synth.getVoices());
    };
    synth.addEventListener('voiceschanged', finish);
    setTimeout(finish, timeoutMs);
  });
}

export function englishVoices(voices: SpeechSynthesisVoice[]): ClassifiedVoice[] {
  return voices
    .filter((v) => (v.lang || '').toLowerCase().startsWith('en'))
    .map(classifyVoice)
    .sort((a, b) => b.quality - a.quality);
}

export type VoiceMap = Record<VoiceProfile, SpeechSynthesisVoice | undefined>;

/**
 * Chooses the best available voice for each of the four profiles, trying to keep them distinct
 * so that different speakers sound different even when the exact accent/gender is missing.
 */
export function buildVoiceMap(voices: SpeechSynthesisVoice[]): VoiceMap {
  const english = englishVoices(voices);
  const used = new Set<string>();
  const profiles: VoiceProfile[] = ['us-female', 'us-male', 'uk-female', 'uk-male'];
  const map: VoiceMap = { 'us-female': undefined, 'us-male': undefined, 'uk-female': undefined, 'uk-male': undefined };

  const tiers = (profile: VoiceProfile): ((v: ClassifiedVoice) => boolean)[] => {
    const [accent, gender] = profile.split('-') as [Accent, Gender];
    const otherAccent: Accent = accent === 'us' ? 'uk' : 'us';
    return [
      (v) => v.accent === accent && v.gender === gender,
      (v) => v.accent === accent && v.gender === 'unknown',
      (v) => v.accent === otherAccent && v.gender === gender,
      (v) => v.accent === 'other' && v.gender === gender,
      (v) => v.accent === accent,
      () => true,
    ];
  };

  for (const profile of profiles) {
    let chosen: ClassifiedVoice | undefined;
    const ordered = tiers(profile);
    // Prefer an unused voice; when the gender-aware tiers only offer used voices, reuse one of those
    // rather than falling back to a voice of the wrong gender.
    for (let i = 0; i < ordered.length && !chosen; i++) {
      chosen = english.find((v) => ordered[i](v) && !used.has(v.voice.voiceURI));
      if (!chosen && i < 4) chosen = english.find(ordered[i]);
    }
    if (chosen) {
      map[profile] = chosen.voice;
      used.add(chosen.voice.voiceURI);
    }
  }
  return map;
}

export interface PlaybackHandlers {
  onLine?: (index: number) => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

/** Plays a listening script line by line with the mapped voices. Call `stop()` to cancel. */
export class ScriptPlayer {
  private cancelled = false;
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private readonly script: ListeningScript,
    private readonly voices: VoiceMap,
    private readonly rateMultiplier = 1,
  ) {}

  play(handlers: PlaybackHandlers = {}): void {
    if (!speechSupported()) {
      handlers.onError?.('Speech synthesis is not supported in this browser.');
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    this.cancelled = false;
    const lines = this.script.lines;
    const rate = Math.min(1.5, Math.max(0.6, this.script.rate * this.rateMultiplier));

    const speakLine = (index: number) => {
      if (this.cancelled) return;
      if (index >= lines.length) {
        handlers.onEnd?.();
        return;
      }
      const line = lines[index];
      const utterance = new SpeechSynthesisUtterance(line.text);
      const voice = this.voices[line.voice];
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = line.voice.startsWith('uk') ? 'en-GB' : 'en-US';
      }
      utterance.rate = rate;
      utterance.pitch = 1;
      utterance.volume = 1;
      let finished = false;
      const next = () => {
        if (finished) return;
        finished = true;
        if (this.cancelled) return;
        // Natural pause between speaker turns.
        this.timer = setTimeout(() => speakLine(index + 1), index + 1 < lines.length && lines[index + 1].speaker !== line.speaker ? 550 : 300);
      };
      utterance.onstart = () => handlers.onLine?.(index);
      utterance.onend = next;
      utterance.onerror = (e) => {
        if (e.error === 'interrupted' || e.error === 'canceled') return;
        handlers.onError?.(`Speech error: ${e.error}`);
        next();
      };
      synth.speak(utterance);
      // Some Chromium builds pause long queues; nudge them.
      if (synth.paused) synth.resume();
    };
    speakLine(0);
  }

  stop(): void {
    this.cancelled = true;
    if (this.timer) clearTimeout(this.timer);
    if (speechSupported()) window.speechSynthesis.cancel();
  }
}

/** Speaks a single test sentence; resolves when it ends or fails. */
export function speakTest(voice: SpeechSynthesisVoice | undefined, text: string, rate = 1): Promise<boolean> {
  return new Promise((resolve) => {
    if (!speechSupported()) {
      resolve(false);
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    } else {
      u.lang = 'en-US';
    }
    u.rate = rate;
    u.onend = () => resolve(true);
    u.onerror = () => resolve(false);
    synth.speak(u);
    if (synth.paused) synth.resume();
  });
}
