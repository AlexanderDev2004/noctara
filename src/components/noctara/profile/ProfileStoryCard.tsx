import { Link } from '@tanstack/react-router'

import type { Story } from '#/services/stories'

type ProfileStoryCardProps = {
  story: Story
}

type VoteKey = keyof Story['votes']

const voteMeta: Array<{
  key: VoteKey
  label: string
  className: string
}> = [
  {
    key: 'real',
    label: 'Real',
    className: 'bg-[linear-gradient(90deg,#307f50,#58c682)]',
  },
  {
    key: 'fiction',
    label: 'Fiction',
    className: 'bg-[linear-gradient(90deg,#5f3c82,#a770e6)]',
  },
  {
    key: 'unexplained',
    label: 'Unexplained',
    className: 'bg-[linear-gradient(90deg,#8b5326,#e79b4d)]',
  },
]

const postedAtFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

export default function ProfileStoryCard({ story }: ProfileStoryCardProps) {
  const totalVotes = story.votes.real + story.votes.fiction + story.votes.unexplained

  return (
    <article className="profile-card profile-hover-glow rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="m-0 text-xl font-semibold tracking-tight text-[#f2ebfb]">
          <Link
            to="/stories/$storyId"
            params={{ storyId: story.id }}
            className="noctara-story-link"
          >
            {story.title}
          </Link>
        </h2>

        <time
          className="shrink-0 text-xs text-[rgba(194,178,215,0.8)]"
          dateTime={story.submittedAt}
        >
          {postedAtFormatter.format(new Date(story.submittedAt))}
        </time>
      </div>

      <p className="mb-0 mt-3 text-sm leading-7 text-[rgba(214,204,230,0.88)]">
        {story.excerpt}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {story.tags.map((tag) => (
          <span key={tag} className="profile-chip">
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-4">
        <div className="profile-vote-track">
          {voteMeta.map((vote, index) => {
            const percent = totalVotes > 0 ? Math.round((story.votes[vote.key] / totalVotes) * 100) : 0

            return (
              <span
                key={vote.key}
                className={`profile-vote-segment ${vote.className}`}
                style={{ width: `${percent}%`, animationDelay: `${index * 70}ms` }}
              />
            )
          })}
        </div>

        <div className="mt-2 grid grid-cols-3 gap-2 text-[11px] font-semibold tracking-[0.08em] text-[rgba(209,193,227,0.84)] uppercase">
          {voteMeta.map((vote) => {
            const percent = totalVotes > 0 ? Math.round((story.votes[vote.key] / totalVotes) * 100) : 0

            return (
              <p
                key={vote.key}
                className="m-0 rounded-md border border-[rgba(255,255,255,0.08)] bg-[rgba(13,13,18,0.7)] px-2 py-1 text-center"
              >
                {vote.label} {percent}%
              </p>
            )
          })}
        </div>
      </div>
    </article>
  )
}
