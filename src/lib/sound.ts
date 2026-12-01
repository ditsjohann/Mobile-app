import { createAudioPlayer, type AudioPlayer } from 'expo-audio';

/** Short UI sounds, generated for Daily Spark (assets/sounds). */
const SOURCES = {
  click: require('@/assets/sounds/click.wav'),
  accent: require('@/assets/sounds/accent.wav'),
  chime: require('@/assets/sounds/chime.wav'),
  rip: require('@/assets/sounds/rip.wav'),
  pop: require('@/assets/sounds/pop.wav'),
  success: require('@/assets/sounds/success.wav'),
  wrong: require('@/assets/sounds/wrong.wav'),
} as const;

export type SoundName = keyof typeof SOURCES;

let enabled = true;
const players: Partial<Record<SoundName, AudioPlayer>> = {};

export function setSoundEnabled(on: boolean) {
  enabled = on;
}

export function play(name: SoundName, volume = 1) {
  if (!enabled) return;
  try {
    const p = (players[name] ??= createAudioPlayer(SOURCES[name]));
    p.volume = volume;
    Promise.resolve(p.seekTo(0))
      .catch(() => {})
      .finally(() => {
        try {
          p.play();
        } catch {
          // ignore: audio may be blocked until the first user gesture on web
        }
      });
  } catch {
    // audio unavailable
  }
}
