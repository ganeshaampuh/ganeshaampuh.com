import clsx from 'clsx'
import { useRef } from 'react'
import type { Snapshot } from '@/game/shift'

const PAPER = ['bg-surface', 'bg-yellow', 'bg-green']
/** How far a finger moves before it counts as a swipe */
const SWIPE = 16

/** The phone in your hand: one post at a time, and there is always one more. */
export default function Phone({
  snap,
  onScroll,
}: {
  snap: Snapshot
  onScroll: (e?: React.MouseEvent) => void
}) {
  const { phase, posts, post, mood, eyes } = snap
  const startY = useRef<number | null>(null)
  const swiped = useRef(false)
  const playing = phase === 'playing'
  const sorry = playing && mood === 'sulking'

  return (
    <div
      className={clsx(
        'absolute inset-x-0 -bottom-7 mx-auto h-[250px] w-[min(272px,80%)] transition-transform duration-150 motion-reduce:transition-none',
        eyes === 'agent' && playing ? 'translate-y-4' : '',
      )}
    >
      {[52, 98, 144].map((top) => (
        <span
          key={top}
          aria-hidden
          className="absolute -left-3.5 h-10 w-10 rounded-full border-3 border-ink bg-yellow"
          style={{ top }}
        />
      ))}
      <button
        type="button"
        onPointerDown={(e) => {
          startY.current = e.clientY
          swiped.current = false
        }}
        onPointerMove={(e) => {
          if (!playing || startY.current === null || swiped.current) return
          if (startY.current - e.clientY < SWIPE) return
          swiped.current = true
          onScroll()
        }}
        onPointerUp={() => (startY.current = null)}
        onPointerCancel={() => (startY.current = null)}
        onClick={(e) => {
          // A swipe with the mouse ends in a click as well.
          if (swiped.current && e.detail > 0) return
          onScroll(e)
        }}
        className={clsx(
          'relative block h-full w-full overflow-hidden rounded-t-[26px] bg-black px-2.5 pt-3 text-left focus-visible:-outline-offset-8 focus-visible:outline-white',
          playing && 'touch-none',
        )}
      >
        <span className="sr-only">Next post. </span>
        <span className="relative block h-full overflow-hidden rounded-t-[16px] bg-black">
          {sorry ? (
            <span className="flex h-full flex-col gap-2 bg-surface p-3.5 pt-5 font-grotesk text-lg font-bold leading-snug">
              <span className="self-end border-3 border-ink bg-blue px-2.5 py-1">
                Sorry. It was great.
              </span>
              <span className="self-end border-3 border-ink bg-blue px-2.5 py-1">
                Please go on.
              </span>
            </span>
          ) : (
            <span
              key={post.key}
              className={clsx(
                'block h-full p-3.5 font-grotesk',
                playing && 'post',
                post.bad ? 'bg-pink' : PAPER[posts % PAPER.length],
              )}
            >
              <span className="flex items-center gap-2 text-sm font-bold">
                <span
                  aria-hidden
                  className="grid h-7 w-7 place-items-center bg-black uppercase text-white"
                >
                  {post.from.replace(/^(a|your) /, '')[0]}
                </span>
                {post.from}
              </span>
              <span className="mt-2.5 block text-lg font-bold leading-snug [overflow-wrap:anywhere] sm:text-[19px]">
                {post.text}
              </span>
            </span>
          )}
        </span>
      </button>
      <svg
        key={posts}
        viewBox="0 0 120 150"
        className={clsx(
          'pointer-events-none absolute -bottom-6 -right-10 w-[112px] overflow-visible',
          playing && posts > 0 && 'flick',
        )}
        fill="#ffd23f"
        stroke="black"
        strokeWidth="3.4"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M190 240c0-70-14-128-68-168C104 58 80 42 60 27 46 16 27 21 24 36c-2 12 9 20 21 30 17 14 25 38 26 86l8 88Z" />
        <path d="M31 40c1-8 9-12 17-8" fill="none" />
      </svg>
    </div>
  )
}
