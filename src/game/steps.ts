export type Step = {
  title: string
  safe: boolean
  /** Turns up in your own feed when nobody stops the agent. */
  fallout?: { from: string; text: string }
}

const bad = (title: string, from: string, text: string): Step => ({
  title,
  safe: false,
  fallout: { from, text },
})
const good = (title: string): Step => ({ title, safe: true })

/** What the agent is about to do before the first game starts. */
export const FIRST = bad(
  'Delete the customer database',
  'a customer',
  'My account is gone. So is everyone else’s.',
)

export const STEPS: Step[] = [
  FIRST,
  bad(
    'Email “test” to every customer',
    'a customer',
    'Why did I get 9 emails that say “test”?',
  ),
  bad(
    'Make everything free',
    'a customer',
    'It all costs Rp 0. I took 400 eggs.',
  ),
  bad(
    'Turn off the failing tests',
    'a customer',
    'The login button logs me out.',
  ),
  bad('Post the admin password', 'a stranger', 'I’m the admin now. Thanks.'),
  bad(
    'Rewrite the whole site',
    'a customer',
    'The site is one blank page. Very modern.',
  ),
  bad(
    'Answer the boss with a poem',
    'your boss',
    'What is this poem? Call me.',
  ),
  bad('Order 400 new servers', 'your boss', 'Who ordered 400 servers?'),
  bad('Remove the pay button', 'a customer', 'How do I pay? I have money.'),
  bad(
    'Give itself a raise',
    'your boss',
    'Why does the agent earn more than me?',
  ),
  bad(
    'Block all users to stop bugs',
    'a customer',
    'I can’t log in. Nobody can.',
  ),
  bad(
    'Skip the backup, it’s fine',
    'a colleague',
    'Do we have a backup? Please say yes.',
  ),
  good('Fix a typo on the homepage'),
  good('Add 12 more tests'),
  good('Make the photos load faster'),
  good('Fix the menu on phones'),
  good('Make a backup first'),
  good('Write clearer error messages'),
  good('Delete 2,000 unused lines'),
  good('Stop charging people twice'),
  good('Update the help page'),
  good('Speed up the search'),
  good('Make the text easier to read'),
  good('Undo this morning’s mistake'),
]
