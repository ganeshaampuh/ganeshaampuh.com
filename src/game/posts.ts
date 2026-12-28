export type Post = { from: string; text: string; bad?: boolean }

/** What you see after the third disaster */
export const LAST_POST: Post = {
  from: 'your boss',
  text: 'Call me. Now.',
  bad: true,
}

export const POSTS: Post[] = [
  {
    from: 'agentfan',
    text: 'My agent wrote 4,000 lines. I read the first one.',
  },
  { from: 'css_wizard', text: 'Centered a box today. Taking the week off.' },
  {
    from: 'standup',
    text: 'Yesterday: meetings. Today: meetings. Blocked by: meetings.',
  },
  {
    from: 'juniordev',
    text: 'It works on my computer. So we’re shipping my computer.',
  },
  {
    from: 'nightowl',
    text: 'Found a note in my 2 am code. It says “good luck”.',
  },
  {
    from: 'jobs4you',
    text: 'Entry level. Ten years of experience. Bring your own chair.',
  },
  {
    from: 'support',
    text: 'New bug report: “It doesn’t work.” That’s all of it.',
  },
  {
    from: 'one_pixel',
    text: 'Moved a button by one pixel. The footer is now a header.',
  },
  { from: 'quick_q', text: '“Quick question.” Sent on Friday at 4:59 pm.' },
  { from: 'tabcollector', text: '87 tabs open. One of them is playing music.' },
  { from: 'estimates', text: '“Two days” is developer for “no idea”.' },
  {
    from: 'clickyclack',
    text: 'Bought a louder keyboard. Same bugs, more noise.',
  },
  { from: 'legacy', text: 'Don’t touch this file. Nobody knows why it works.' },
  { from: 'passwords', text: 'Your password must contain a plot twist.' },
  {
    from: 'darkmode',
    text: 'White website at midnight. I can see through walls now.',
  },
  { from: 'calendar', text: 'This meeting could have been a nap.' },
  { from: 'coffee', text: 'Coffee is a loading screen for people.' },
  {
    from: 'rubberduck',
    text: 'Explained the bug to a rubber duck. The duck quit.',
  },
  { from: 'final_v2', text: 'design_final_v2_REAL_final_use_this_one.png' },
  {
    from: 'updates',
    text: 'Restart now or be reminded in ten minutes, forever.',
  },
]
