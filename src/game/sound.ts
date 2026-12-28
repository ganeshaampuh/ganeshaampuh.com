import type { Sound } from './shift'

let audio: AudioContext | undefined

const TONES: Record<Sound, [from: number, to: number, seconds: number]> = {
  scroll: [900, 600, 0.04],
  good: [520, 780, 0.09],
  bad: [300, 110, 0.28],
  end: [440, 880, 0.4],
}

/** Plays a short blip. */
export function blip(sound: Sound) {
  audio ??= new AudioContext()
  if (audio.state === 'suspended') void audio.resume()
  const [from, to, seconds] = TONES[sound]
  const now = audio.currentTime
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(from, now)
  osc.frequency.exponentialRampToValueAtTime(to, now + seconds)
  gain.gain.setValueAtTime(0.12, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + seconds)
  osc.connect(gain).connect(audio.destination)
  osc.start(now)
  osc.stop(now + seconds)
}
