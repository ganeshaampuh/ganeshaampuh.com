'use client'

import clsx from 'clsx'
import { Check, Pause, Play, Volume2, VolumeX, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { clock, IDLE, MAX_DISASTERS, Shift, type Snapshot } from '@/game/shift'
import { blip } from '@/game/sound'
import Agent from './agent'
import Phone from './phone'

const BEST_KEY = 'doom-scroll-best'
const SOUND_KEY = 'doom-scroll-sound'
/** Taps meant for the phone must not press "Play again". */
const SETTLE_MS = 700
/** One post for this many pixels of mouse wheel or trackpad */
const WHEEL_STEP = 50
/** The clock turns black for the last hour. */
const LAST_HOUR = 6

// Storage can be blocked, for example in private windows.
function load(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {}
}

const count = (n: number, thing: string) => `${n} ${thing}${n === 1 ? '' : 's'}`

/** The page hero: a name on one side, a phone and a busy agent on the other. */
export default function DoomScroll({
  children,
}: {
  children: React.ReactNode
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<HTMLDivElement>(null)
  const mainButtonRef = useRef<HTMLButtonElement>(null)
  const shiftRef = useRef<Shift | null>(null)
  const soundRef = useRef(false)
  const endedAtRef = useRef(-Infinity)

  const [snap, setSnap] = useState<Snapshot>(IDLE)
  const [best, setBest] = useState(0)
  const [sound, setSound] = useState(false)

  const { phase, seconds, posts, disasters, jobs, log } = snap
  const running = phase === 'playing' || phase === 'paused'

  useEffect(() => {
    const shift = new Shift(setSnap, (s) => soundRef.current && blip(s))
    shiftRef.current = shift
    setBest(Number(load(BEST_KEY)) || 0)
    soundRef.current = load(SOUND_KEY) === 'on'
    setSound(soundRef.current)

    const pause = () => shift.pause()
    const onHide = () => document.hidden && pause()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const key = e.key.toLowerCase()
      const onButton = (e.target as Element).closest?.('button, a')
      if (key === 'arrowdown' || (key === ' ' && !onButton)) {
        if (shift.phase !== 'playing') return
        // Keep the page still, also while the key is held down.
        e.preventDefault()
        if (!e.repeat) shift.scroll()
      } else if (e.repeat) return
      else if (key === 's') shift.stop()
      else if (key === 'p' || key === 'escape') shift.togglePause()
    }
    const watcher = new IntersectionObserver(
      ([entry]) => entry.intersectionRatio < 0.4 && pause(),
      { threshold: [0, 0.4] },
    )
    watcher.observe(frameRef.current!)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('blur', pause)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      watcher.disconnect()
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('blur', pause)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [])

  // The clock runs only while the game does, and so does the mouse wheel.
  useEffect(() => {
    if (phase !== 'playing') return
    const game = gameRef.current!
    game.focus({ preventScroll: true })

    let last = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      shiftRef.current?.tick(Math.min(Math.max(now - last, 0) / 1000, 0.1))
      last = now
      frame = requestAnimationFrame(tick)
    })

    let travel = 0
    let lastWheel = 0
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return // zoom
      e.preventDefault()
      if (e.timeStamp - lastWheel > 200) travel = 0
      lastWheel = e.timeStamp
      travel += e.deltaMode ? Math.sign(e.deltaY) * WHEEL_STEP : e.deltaY
      if (travel < WHEEL_STEP) return
      travel = 0
      shiftRef.current?.scroll()
    }
    game.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      cancelAnimationFrame(frame)
      game.removeEventListener('wheel', onWheel)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'done') return
    endedAtRef.current = performance.now()
    mainButtonRef.current?.focus({ preventScroll: true })
  }, [phase])

  useEffect(() => {
    if (phase === 'done' && posts > best) {
      setBest(posts)
      save(BEST_KEY, String(posts))
    }
  }, [phase, posts, best])

  const start = () => {
    shiftRef.current?.start()
    // On a phone the score and the game together fill the screen.
    if (matchMedia('(min-width: 1024px)').matches)
      frameRef.current?.scrollIntoView({ block: 'nearest' })
    else panelRef.current?.scrollIntoView({ block: 'start' })
  }
  const togglePause = () => shiftRef.current?.togglePause()

  const toggleSound = () => {
    soundRef.current = !soundRef.current
    setSound(soundRef.current)
    save(SOUND_KEY, soundRef.current ? 'on' : 'off')
    if (soundRef.current) blip('good')
  }

  /** The game on the start screen is real: the first move starts the clock. */
  const move = (what: 'scroll' | 'stop') => (e?: React.MouseEvent) => {
    const shift = shiftRef.current!
    if (shift.phase === 'idle') start()
    shift[what]()
    // After a mouse click, Space goes back to scrolling.
    if (e && e.detail > 0) gameRef.current?.focus({ preventScroll: true })
  }

  const onGameClick = (e: React.MouseEvent) => {
    // The phone and the Stop button speak for themselves.
    if ((e.target as Element).closest('button')) return
    if (shiftRef.current!.phase === 'idle') start()
    else if (phase === 'paused') togglePause()
  }

  return (
    <section className="hero overflow-x-clip border-b-4 border-ink bg-yellow text-ink">
      <div className="mx-auto grid w-full max-w-[1184px] grid-cols-[minmax(0,1fr)] gap-x-16 px-5 pb-12 pt-8 sm:px-8 sm:pt-12 lg:min-h-[calc(100svh-64px)] lg:grid-cols-[minmax(0,1fr)_440px] lg:content-center lg:pb-16 lg:pt-6">
        {/* On a wide screen this side is exactly as tall as the game: the name
            starts at its top edge and the button ends at its bottom edge. */}
        <div className="lg:flex lg:flex-col">
          <div>{children}</div>

          <div
            ref={panelRef}
            className={clsx(
              'pb-4 pt-4 lg:flex lg:h-0 lg:grow lg:flex-col lg:pb-0 lg:pt-7',
              running && 'min-h-[136px]',
            )}
            onClickCapture={(e) => {
              if (performance.now() - endedAtRef.current > SETTLE_MS) return
              e.preventDefault()
              e.stopPropagation()
            }}
          >
            {running && (
              <>
                <div className="flex items-center gap-2.5 sm:gap-5">
                  <div className="grid max-w-[340px] flex-1 grid-cols-3 divide-x-3 divide-ink border-3 border-ink shadow-sm lg:shadow">
                    <Figure
                      value={clock(seconds).split(' ')[0]}
                      label={clock(seconds).split(' ')[1]}
                      className={
                        seconds > LAST_HOUR
                          ? 'bg-surface'
                          : 'bg-black text-white'
                      }
                    />
                    <Figure
                      value={posts}
                      label={posts === 1 ? 'post' : 'posts'}
                    />
                    <Figure
                      value={`${disasters}/${MAX_DISASTERS}`}
                      label="disasters"
                      className="bg-pink"
                    />
                  </div>
                  <div className="ml-auto flex gap-2 lg:ml-0">
                    <button
                      type="button"
                      onClick={toggleSound}
                      aria-pressed={sound}
                      aria-label="Sound"
                      className="press press-sm bg-surface p-2"
                    >
                      {sound ? <Volume2 size={20} /> : <VolumeX size={20} />}
                    </button>
                    <button
                      type="button"
                      onClick={togglePause}
                      aria-label={phase === 'paused' ? 'Resume' : 'Pause'}
                      className="press press-sm bg-surface p-2"
                    >
                      {phase === 'paused' ? (
                        <Play size={20} />
                      ) : (
                        <Pause size={20} />
                      )}
                    </button>
                  </div>
                </div>

                {phase === 'paused' ? (
                  <div className="mt-3 lg:mt-6">
                    <MainButton onClick={togglePause}>Resume</MainButton>
                  </div>
                ) : (
                  <div
                    role="log"
                    aria-label="What the agent has done"
                    className="mt-3 flex flex-col items-start gap-3.5 lg:mt-6"
                  >
                    {log.length === 0 && (
                      <p className="py-1.5 font-grotesk text-lg font-bold">
                        {posts > 0 ? (
                          'Stop scrolling to look up.'
                        ) : (
                          <>
                            <span className="coarse:hidden">
                              Scroll the phone, or press ↓.
                            </span>
                            <span className="hidden coarse:inline">
                              Swipe the phone, or tap it.
                            </span>
                          </>
                        )}
                      </p>
                    )}
                    {log.map(({ key, text, bad }, i) => (
                      <p
                        key={key}
                        className={clsx(
                          'report flex max-w-full items-center gap-2 border-3 border-ink px-3 py-1.5 font-grotesk text-sm font-bold shadow-sm [@media(min-width:360px)]:text-base',
                          bad ? 'bg-pink' : 'bg-surface',
                          i > 0 && 'hidden lg:flex',
                        )}
                      >
                        {bad ? (
                          <X size={18} strokeWidth={3.5} className="shrink-0" />
                        ) : (
                          <Check
                            size={18}
                            strokeWidth={3.5}
                            className="shrink-0"
                          />
                        )}
                        <span className="truncate">{text}</span>
                      </p>
                    ))}
                  </div>
                )}
              </>
            )}

            {phase === 'idle' && (
              <div className="lg:mt-auto">
                <p className="max-w-[42ch] font-grotesk text-lg font-medium sm:text-xl">
                  Scroll as many posts as you can while your agent does the
                  work. Look up in time to stop it from doing something stupid.
                </p>
                <div className="mt-5 flex items-center gap-5">
                  <MainButton onClick={start}>Play</MainButton>
                  {best > 0 && (
                    <p className="font-semibold">
                      Your best: {count(best, 'post')}
                    </p>
                  )}
                </div>
              </div>
            )}

            {phase === 'done' && (
              <div className="lg:mt-auto">
                <p className="font-grotesk text-2xl font-bold tracking-tight sm:text-3xl">
                  {verdict(snap)}
                </p>
                <p className="mt-3 max-w-[46ch] sm:text-lg">
                  {jobs
                    ? `The agent finished ${count(jobs, 'job')} on its own. `
                    : 'The agent finished nothing useful. '}
                  Agents are fast, but someone still has to look up from the
                  phone.
                </p>
                <div className="mt-5 flex items-center gap-5 lg:mt-4">
                  <MainButton ref={mainButtonRef} onClick={start}>
                    Play again
                  </MainButton>
                  <p className="font-semibold">
                    Your best: {count(Math.max(best, posts), 'post')}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          ref={frameRef}
          className={clsx(
            'relative select-none scroll-my-4 self-center',
            phase === 'idle' || phase === 'paused' ? 'cursor-pointer' : '',
          )}
          onClick={onGameClick}
        >
          <div
            ref={gameRef}
            tabIndex={-1}
            role="group"
            aria-label="Doomscroll: scroll the phone and stop the agent in time"
            inert={phase === 'paused' || phase === 'done'}
            className={clsx(
              'relative h-[500px] overflow-hidden overflow-clip border-3 border-ink bg-blue pt-4 shadow-lg outline-none transition-opacity motion-reduce:transition-none sm:h-[524px] sm:pt-6',
              phase === 'paused' && 'opacity-50',
            )}
          >
            <Agent snap={snap} onStop={move('stop')} />
            <Phone snap={snap} onScroll={move('scroll')} />
          </div>
        </div>
      </div>
    </section>
  )
}

function verdict({ posts, disasters }: Snapshot) {
  if (disasters === MAX_DISASTERS)
    return `The agent broke ${MAX_DISASTERS} things. Your boss is calling.`
  if (disasters)
    return `${count(posts, 'post')}, ${count(disasters, 'disaster')}. Not bad for a workday.`
  return `You scrolled past ${count(posts, 'post')} and nothing broke.`
}

function Figure({
  value,
  label,
  className = 'bg-surface',
}: {
  value: React.ReactNode
  label: string
  className?: string
}) {
  return (
    <p
      className={clsx(
        'py-1 text-center font-grotesk leading-none lg:py-2.5',
        className,
      )}
    >
      <span className="block text-2xl font-bold tabular-nums lg:text-4xl">
        {value}
      </span>
      <span className="text-[11px] font-medium lg:text-base [@media(min-width:360px)]:text-xs">
        {label}
      </span>
    </p>
  )
}

function MainButton(props: React.ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className="press bg-surface px-8 py-3 text-lg"
      {...props}
    />
  )
}
