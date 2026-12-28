import clsx from 'clsx'

/** Shared page width and spacing for everything below the header. */
export default function Page({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={clsx(
        'mx-auto w-full max-w-[1184px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16',
        className,
      )}
    >
      {children}
    </div>
  )
}
