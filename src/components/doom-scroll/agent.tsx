import clsx from 'clsx'
import type { Mood, Snapshot } from '@/game/shift'

const LOOKS: Record<Mood, { chip: string; color: string; says: string }> = {
  working: { chip: 'Working', color: 'bg-green', says: '' },
  thinking: {
    chip: 'Thinking',
    color: 'bg-surface',
    says: 'Looking for something to do…',
  },
  caught: { chip: 'Stopped', color: 'bg-surface', says: 'Fine. I won’t.' },
  sulking: {
    chip: 'Hurt',
    color: 'bg-yellow',
    says: 'But that was a good idea.',
  },
  broke: {
    chip: 'Oops',
    color: 'bg-pink',
    says: 'Done. Was that important?',
  },
}

/** The laptop: what the agent does next, and the only button that matters. */
export default function Agent({
  snap,
  onStop,
}: {
  snap: Snapshot
  onStop: (e: React.MouseEvent) => void
}) {
  const { phase, mood, step, eyes, disasters } = snap
  const { chip, color, says } = LOOKS[mood]
  const over = phase === 'done'

  const line = over
    ? mood === 'broke'
      ? 'I can fix this. I think.'
      : 'Same time tomorrow?'
    : phase === 'paused'
      ? 'Waiting for you.'
      : step?.title ?? says

  return (
    <div key={disasters} className={clsx(disasters > 0 && 'jolt')}>
      <div className="mx-4 border-3 border-ink bg-surface sm:mx-7">
        {/* Your eyes are on the phone, so all of this is a blur. */}
        <div
          className={clsx(
            'transition-[filter] duration-150 motion-reduce:transition-none',
            eyes === 'phone' && phase === 'playing' && 'blur-[5px]',
          )}
        >
          <div className="flex items-center justify-between border-b-3 border-ink px-3 py-1.5 font-grotesk font-bold">
            <span className="text-lg">Your agent</span>
            <span
              className={clsx(
                'border-2 border-ink px-2 py-0.5 text-sm',
                over ? 'bg-surface' : color,
              )}
            >
              {over ? 'Done' : chip}
            </span>
          </div>
          <div className="flex h-[104px] items-center gap-3 px-3 sm:gap-4 sm:px-4">
            <Robot mood={mood} />
            <p
              role="status"
              className={clsx(
                'font-grotesk text-xl font-bold leading-tight sm:text-2xl sm:leading-tight',
                !step && 'opacity-70',
              )}
            >
              {line}
            </p>
          </div>
        </div>
        <div className="h-4 border-y-3 border-ink" aria-hidden>
          {step && phase !== 'done' && (
            <div
              key={step.key}
              className={clsx(
                'h-full origin-left bg-black',
                phase === 'idle' ? 'scale-x-[0.35]' : 'work',
              )}
              style={
                {
                  '--life': `${step.life}s`,
                  animationPlayState: phase === 'paused' ? 'paused' : 'running',
                } as React.CSSProperties
              }
            />
          )}
        </div>
        <div className="p-2.5">
          <button
            type="button"
            onClick={onStop}
            aria-keyshortcuts="s"
            className={clsx(
              'press press-sm flex w-full items-center justify-center gap-2.5 py-1.5 text-lg',
              phase === 'playing' ? 'bg-pink' : 'bg-surface',
            )}
          >
            Stop
            {phase === 'playing' && (
              <kbd className="border-2 border-ink bg-surface px-1.5 font-mono text-sm leading-tight coarse:hidden">
                S
              </kbd>
            )}
          </button>
        </div>
      </div>
      {/* The keyboard, mostly behind the phone */}
      <div
        aria-hidden
        className="mx-1 flex h-[22px] items-center justify-between border-3 border-ink bg-surface px-3 sm:mx-2.5"
      >
        <span className="h-1.5 w-12 bg-black" />
        <span className="h-1.5 w-12 bg-black" />
      </div>
    </div>
  )
}

/** A face with one feeling per mood. */
function Robot({ mood }: { mood: Mood }) {
  const face = {
    working: '#74b9ff',
    thinking: '#74b9ff',
    caught: '#88d498',
    sulking: '#ffd23f',
    broke: '#ff6b6b',
  }[mood]
  return (
    <svg
      viewBox="0 0 80 84"
      className="w-[68px] shrink-0 sm:w-[80px]"
      fill="none"
      stroke="black"
      strokeWidth="3.5"
      aria-hidden
    >
      <path d={mood === 'sulking' ? 'M40 20c0-9 5-12 13-11' : 'M40 20V9'} />
      <rect
        x={mood === 'sulking' ? 51 : 35}
        y={mood === 'sulking' ? 4 : 2}
        width="10"
        height="10"
        fill={mood === 'broke' ? '#ff6b6b' : '#ffd23f'}
      />
      <rect x="3" y="40" width="9" height="18" fill="white" />
      <rect x="68" y="40" width="9" height="18" fill="white" />
      <rect x="11" y="20" width="58" height="58" fill={face} />
      {mood === 'broke' ? (
        <path d="m22 36 12 12m0-12L22 48m24-12 12 12m0-12L46 48" />
      ) : (
        <g className={clsx(mood === 'working' && 'blink')}>
          <rect x="20" y="34" width="16" height="16" fill="white" />
          <rect x="44" y="34" width="16" height="16" fill="white" />
          <g fill="black" stroke="none">
            {mood === 'working' && <path d="M26 42h8v7h-8zM50 42h8v7h-8z" />}
            {mood === 'thinking' && <path d="M27 35h8v7h-8zM51 35h8v7h-8z" />}
            {mood === 'caught' && <path d="M26 40h4v4h-4zM50 40h4v4h-4z" />}
            {mood === 'sulking' && (
              <path d="M20 34h16v7H20zM44 34h16v7H44zM24 42h7v7h-7zM48 42h7v7h-7z" />
            )}
          </g>
        </g>
      )}
      {mood === 'working' && <path d="M28 61h24" />}
      {mood === 'thinking' && <path d="M40 62h12" />}
      {mood === 'caught' && (
        <rect x="35" y="57" width="10" height="10" fill="white" />
      )}
      {mood === 'sulking' && <path d="M29 67v-5h22v5" />}
      {mood === 'broke' && <path d="m25 64 6-5 6 5 6-5 6 5 6-5" />}
    </svg>
  )
}
