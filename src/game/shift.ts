import { LAST_POST, POSTS, type Post } from './posts'
import { FIRST, STEPS, type Step } from './steps'

export type Phase = 'idle' | 'playing' | 'paused' | 'done'
export type Sound = 'scroll' | 'good' | 'bad' | 'end'
/** What the agent is up to. */
export type Mood = 'working' | 'thinking' | 'caught' | 'sulking' | 'broke'

/** What you look at. The other thing is out of focus. */
export type Eyes = 'phone' | 'agent'

export type Snapshot = {
  phase: Phase
  seconds: number
  posts: number
  disasters: number
  /** Jobs that the agent finished without breaking anything. */
  jobs: number
  mood: Mood
  eyes: Eyes
  /** What the agent does next, unless you stop it. */
  step?: Step & { key: number; life: number }
  post: Post & { key: number }
  log: { key: number; text: string; bad: boolean }[]
}

export const DAY = 45
export const MAX_DISASTERS = 3
/** Even a trained thumb needs a moment for each post. */
const THUMB = 0.22
/** Looking up from the phone takes a moment too. */
const LOOK_UP = 0.5
const THINK = 0.7
const SULK = 1.8

export const IDLE: Snapshot = {
  phase: 'idle',
  seconds: DAY,
  posts: 0,
  disasters: 0,
  jobs: 0,
  mood: 'working',
  eyes: 'agent',
  step: { ...FIRST, key: 0, life: 0 },
  post: { ...POSTS[0], key: 0 },
  log: [],
}

/** The wall clock: a round is one working day, from 9 to 5. */
export function clock(seconds: number) {
  const hour = 9 + Math.floor(((DAY - seconds) / DAY) * 8)
  return hour < 12 ? `${hour} am` : `${hour > 12 ? hour - 12 : 12} pm`
}

const mix = (from: number, to: number, t: number) => from + (to - from) * t

export class Shift {
  phase: Phase = 'idle'
  private timeLeft = DAY
  private posts = 0
  private disasters = 0
  private jobs = 0
  private mood: Mood = 'working'
  private moodLeft = 0
  private step?: Snapshot['step']
  private stepAge = 0
  private post = IDLE.post
  private thumb = 0
  private lookUp = 0
  private fallout: Post[] = []
  private log: Snapshot['log'] = []
  private steps: Step[] = []
  private feed: Post[] = []
  private sameInRow = 0
  private key = 0
  private rounds = 0

  constructor(
    private onChange: (s: Snapshot) => void,
    private onSound: (s: Sound) => void = () => {},
    private random: () => number = Math.random,
  ) {}

  start() {
    this.phase = 'playing'
    this.timeLeft = DAY
    this.posts = this.disasters = this.jobs = 0
    this.fallout = []
    this.log = []
    this.thumb = this.lookUp = 0
    this.sameInRow = 0
    this.steps = this.shuffle(STEPS)
    if (this.rounds++ === 0) {
      // The first game goes on with what the start screen shows.
      this.steps = [...this.steps.filter((s) => s !== FIRST), FIRST]
      this.feed = this.shuffle(POSTS.slice(1))
    } else this.nextPost()
    this.nextStep()
    this.emit()
  }

  togglePause() {
    if (this.phase === 'playing') this.phase = 'paused'
    else if (this.phase === 'paused') this.phase = 'playing'
    else return
    this.emit()
  }

  pause() {
    if (this.phase === 'playing') this.togglePause()
  }

  /** The next post. Not while you are apologizing to the agent. */
  scroll() {
    if (this.phase !== 'playing' || this.thumb > 0) return false
    if (this.mood === 'sulking') return false
    this.thumb = THUMB
    this.lookUp = LOOK_UP
    this.posts++
    this.nextPost()
    this.onSound('scroll')
    this.emit()
    return true
  }

  /** Stops the step in progress. Returns whether that was a good idea. */
  stop() {
    if (this.phase !== 'playing' || !this.step) return
    const { safe } = this.step
    this.step = undefined
    this.lookUp = 0
    this.feel(safe ? 'sulking' : 'caught', safe ? SULK : THINK)
    this.onSound(safe ? 'bad' : 'good')
    this.emit()
    return !safe
  }

  tick(dt: number) {
    if (this.phase !== 'playing') return
    const second = Math.ceil(this.timeLeft)
    this.timeLeft = Math.max(0, this.timeLeft - dt)
    this.thumb = Math.max(0, this.thumb - dt)
    let changed = Math.ceil(this.timeLeft) !== second

    if (this.lookUp > 0) {
      this.lookUp -= dt
      if (this.lookUp <= 0) changed = true
    }

    if (this.step) {
      this.stepAge += dt
      if (this.stepAge >= this.step.life) {
        this.finishStep()
        changed = true
      }
    } else {
      this.moodLeft -= dt
      if (this.moodLeft <= 0) {
        this.nextStep()
        changed = true
      }
    }

    if (this.disasters === MAX_DISASTERS)
      this.post = { ...LAST_POST, key: ++this.key }
    if (this.timeLeft === 0 || this.disasters === MAX_DISASTERS) {
      this.phase = 'done'
      this.onSound('end')
      changed = true
    }
    if (changed) this.emit()
  }

  private finishStep() {
    const { title, safe, fallout } = this.step!
    this.step = undefined
    this.log = [
      { key: ++this.key, text: title, bad: !safe },
      ...this.log,
    ].slice(0, 2)
    if (safe) {
      this.jobs++
      this.feel('thinking', THINK)
    } else {
      this.disasters++
      this.fallout.push({ ...fallout!, bad: true })
      this.onSound('bad')
      this.feel('broke', THINK * 2)
    }
  }

  private feel(mood: Mood, seconds: number) {
    this.mood = mood
    this.moodLeft = seconds
  }

  private nextPost() {
    if (this.feed.length === 0) this.feed = this.shuffle(POSTS)
    const post = this.fallout.shift() ?? this.feed.pop()!
    this.post = { ...post, key: ++this.key }
  }

  private nextStep() {
    // The agent gets faster during the day. You don't.
    const life = mix(4.2, 2.3, 1 - this.timeLeft / DAY)
    this.step = { ...this.draw(), key: ++this.key, life }
    this.stepAge = 0
    this.mood = 'working'
  }

  /** Draws from a shuffled bag, never more than two of a kind in a row. */
  private draw() {
    if (this.steps.length === 0) this.steps = this.shuffle(STEPS)
    let i = this.steps.length - 1
    if (Math.abs(this.sameInRow) >= 2) {
      const wantSafe = this.sameInRow < 0
      const other = this.steps.findIndex((s) => s.safe === wantSafe)
      if (other >= 0) i = other
    }
    const [step] = this.steps.splice(i, 1)
    const sign = step.safe ? 1 : -1
    this.sameInRow =
      Math.sign(this.sameInRow) === sign ? this.sameInRow + sign : sign
    return step
  }

  private shuffle<T>(items: T[]) {
    const all = [...items]
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(this.random() * (i + 1))
      ;[all[i], all[j]] = [all[j], all[i]]
    }
    return all
  }

  private emit() {
    this.onChange({
      phase: this.phase,
      seconds: Math.ceil(this.timeLeft),
      posts: this.posts,
      disasters: this.disasters,
      jobs: this.jobs,
      mood: this.mood,
      eyes: this.lookUp > 0 ? 'phone' : 'agent',
      step: this.step,
      post: this.post,
      log: this.log,
    })
  }
}
