import AutoScroller from '@/components/AutoScroller';

const sections = [
  {
    title: 'Automate Focused Reading',
    description:
      'Lean back and let the page flow at your pace. Auto Scroll gently guides your attention through long-form content with zero input required.',
    highlights: [
      'Adaptive pace controls',
      'Loop, bounce, or one-shot modes',
      'Responsive to user interactions'
    ]
  },
  {
    title: 'Designed For Immersion',
    description:
      'Vivid gradients and subtle motion cues reduce fatigue. Focus on the narrative while keeping your hands free for note-taking or coffee sipping.',
    highlights: [
      'Cinematic depth layers',
      'Large, legible typography',
      'High-contrast modular layout'
    ]
  },
  {
    title: 'Built For Accessibility',
    description:
      'The experience is keyboard-friendly, respects reduced motion preferences, and pauses automatically when you switch tabs.',
    highlights: [
      'Keyboard-first controls',
      'Visibility aware pausing',
      'No-install instant usage'
    ]
  },
  {
    title: 'Infinite Story Canvas',
    description:
      'Add as many sections as you like and let visitors drift through your content. The engine recalibrates heights in real time to stay smooth.',
    highlights: [
      'Dynamic height detection',
      'RequestAnimationFrame loop',
      'Pixel-perfect control'
    ]
  }
];

const fillerParagraph =
  'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Possimus, fugiat eum! Assumenda, quisquam quibusdam. In, inventore minus illo id magni qui sed fuga explicabo quos dolore, blanditiis praesentium assumenda!';

export default function Page() {
  return (
    <main className="relative min-h-screen bg-gradient-radial pb-40">
      <AutoScroller />
      <header className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-8 px-6 text-center">
        <span className="inline-flex items-center justify-center gap-2 self-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
          Automatic Scroll Demo
        </span>
        <h1 className="text-balance text-4xl font-bold leading-tight text-white md:text-6xl">
          Experience hands-free reading with a self-guided, infinitely looping
          journey down the page.
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-white/70">
          Perfect for storytelling, dashboards, kiosk displays, or any scenario
          where you want content to glide forward without manual scrolling. Tune
          the speed, choose how the scroll behaves, and watch the narrative come
          alive.
        </p>
      </header>
      <section className="mx-auto max-w-6xl space-y-32 px-6">
        {sections.map((section) => (
          <article
            key={section.title}
            className="rounded-3xl border border-white/5 bg-white/[3%] p-10 shadow-[0_40px_120px_-60px_rgba(15,23,42,0.65)] backdrop-blur"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-12">
              <div className="md:w-1/2">
                <h2 className="text-3xl font-semibold text-white md:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/70">
                  {section.description}
                </p>
              </div>
              <ul className="grid flex-1 gap-4 text-sm text-white/60 md:grid-cols-1">
                {section.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-midnight-500/50 px-4 py-3 text-left"
                  >
                    <span className="size-7 rounded-full bg-accent/20 text-center font-semibold text-accent">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 space-y-4 text-base leading-relaxed text-white/60">
              <p>{fillerParagraph}</p>
              <p>{fillerParagraph}</p>
              <p>{fillerParagraph}</p>
            </div>
          </article>
        ))}
      </section>
      <footer className="mx-auto mt-40 max-w-3xl px-6 text-center text-sm text-white/50">
        Built with Next.js and Tailwind CSS to demonstrate an engaging,
        autonomous scrolling experience. Customize the component, embed it into
        your site, and let your stories flow uninterrupted.
      </footer>
    </main>
  );
}
