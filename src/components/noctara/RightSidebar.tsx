import type { Story } from '#/services/stories'

type RightSidebarProps = {
  trendingStories: Story[]
  activeDiscussions: Story[]
}

const compactDateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
})

export default function RightSidebar({
  trendingStories,
  activeDiscussions,
}: RightSidebarProps) {
  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:right-0 lg:block lg:w-72 lg:border-l lg:border-[rgba(239,221,255,0.12)] lg:bg-[rgba(6,6,9,0.78)] lg:backdrop-blur-xl">
      <div className="noctara-soft-scroll h-full space-y-5 overflow-y-auto px-4 pb-8 pt-7">
        <section id="trending" className="noctara-panel rounded-2xl p-4">
          <p className="m-0 text-[11px] font-semibold tracking-[0.2em] text-[rgba(186,158,214,0.72)] uppercase">
            Trending stories
          </p>

          <ul className="mt-3 space-y-3">
            {trendingStories.length > 0 ? (
              trendingStories.map((story) => (
                <li
                  key={story.id}
                  className="rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(12,12,18,0.65)] p-3"
                >
                  <p className="m-0 text-sm leading-6 font-semibold text-[#f1ebfa]">
                    {story.title}
                  </p>
                  <p className="mb-0 mt-2 text-xs text-[rgba(191,178,210,0.8)]">
                    {story.votes.unexplained} unexplained votes
                  </p>
                </li>
              ))
            ) : (
              <li className="text-sm text-[rgba(191,178,210,0.8)]">
                No trending stories yet.
              </li>
            )}
          </ul>
        </section>

        <section id="active-discussions" className="noctara-panel rounded-2xl p-4">
          <p className="m-0 text-[11px] font-semibold tracking-[0.2em] text-[rgba(186,158,214,0.72)] uppercase">
            Active discussions
          </p>

          <ul className="mt-3 space-y-3">
            {activeDiscussions.length > 0 ? (
              activeDiscussions.map((story) => (
                <li
                  key={story.id}
                  className="rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(12,12,18,0.65)] p-3"
                >
                  <p className="m-0 text-sm leading-6 font-semibold text-[#f1ebfa]">
                    {story.title}
                  </p>
                  <p className="mb-0 mt-2 text-xs text-[rgba(191,178,210,0.8)]">
                    {story.commentCount} comments ·{' '}
                    {compactDateFormatter.format(new Date(story.submittedAt))}
                  </p>
                </li>
              ))
            ) : (
              <li className="text-sm text-[rgba(191,178,210,0.8)]">
                Discussions will appear here.
              </li>
            )}
          </ul>
        </section>
      </div>
    </aside>
  )
}
