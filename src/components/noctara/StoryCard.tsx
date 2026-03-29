import { Link } from '@tanstack/react-router'
import { useState } from 'react'

import type { Story } from '#/services/stories'

type VoteType = keyof Story['votes']

type StoryCardProps = {
  story: Story
  animationDelayMs?: number
}

const voteOrder: VoteType[] = ['real', 'fiction', 'unexplained']

const voteStyles: Record<
  VoteType,
  {
    label: string
    barClassName: string
    buttonClassName: string
  }
> = {
  real: {
    label: 'Real',
    barClassName: 'bg-[linear-gradient(90deg,#2d8e60,#53be82)]',
    buttonClassName:
      'border-[rgba(96,191,128,0.45)] bg-[rgba(46,115,73,0.24)] text-[#d6f5df] hover:shadow-[0_0_18px_rgba(82,207,126,0.28)]',
  },
  fiction: {
    label: 'Fiction',
    barClassName: 'bg-[linear-gradient(90deg,#69408a,#9f64db)]',
    buttonClassName:
      'border-[rgba(159,100,219,0.45)] bg-[rgba(94,56,133,0.25)] text-[#e9dcfb] hover:shadow-[0_0_18px_rgba(159,100,219,0.32)]',
  },
  unexplained: {
    label: 'Unexplained',
    barClassName: 'bg-[linear-gradient(90deg,#9f6027,#e88d43)]',
    buttonClassName:
      'border-[rgba(232,141,67,0.5)] bg-[rgba(133,75,28,0.24)] text-[#fbe3cc] hover:shadow-[0_0_18px_rgba(232,141,67,0.3)]',
  },
}

const timestampFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

export default function StoryCard({
  story,
  animationDelayMs = 0,
}: StoryCardProps) {
  const [pressedVote, setPressedVote] = useState<VoteType | null>(null)

  const totalVotes =
    story.votes.real + story.votes.fiction + story.votes.unexplained || 1

  const voteRows = voteOrder.map((voteType) => {
    const count = story.votes[voteType]
    const percentage = Math.round((count / totalVotes) * 100)
    const style = voteStyles[voteType]

    return {
      voteType,
      count,
      percentage,
      ...style,
    }
  })

  function onVoteClick(voteType: VoteType) {
    setPressedVote(voteType)
    window.setTimeout(() => setPressedVote(null), 190)
  }

  return (
    <article
      className="group noctara-panel rise-in relative overflow-hidden rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-[rgba(183,131,236,0.4)] hover:shadow-[0_22px_56px_rgba(65,30,96,0.36)]"
      style={{ animationDelay: `${animationDelayMs}ms` }}
    >
      <div className="pointer-events-none absolute -right-20 -top-24 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(165,109,225,0.2),transparent_62%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <h2 className="m-0 text-2xl leading-tight font-semibold tracking-tight text-[#f3effa]">
        <Link
          to="/stories/$storyId"
          params={{ storyId: story.id }}
          className="noctara-story-link"
        >
          {story.title}
        </Link>
      </h2>

      <p className="mb-0 mt-3 overflow-hidden text-sm leading-7 text-[rgba(220,212,233,0.84)] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3]">
        {story.excerpt}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {story.tags.map((tag) => (
          <span key={tag} className="noctara-chip">
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-5">
        <div className="flex h-2 overflow-hidden rounded-full bg-[rgba(255,255,255,0.08)]">
          {voteRows.map((vote, index) => (
            <span
              key={vote.voteType}
              className={`noctara-vote-segment ${vote.barClassName}`}
              style={{
                width: `${vote.percentage}%`,
                animationDelay: `${index * 75}ms`,
              }}
            />
          ))}
        </div>

        <div className="mt-2 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold tracking-[0.1em] text-[rgba(211,200,227,0.82)] uppercase">
          {voteRows.map((vote) => (
            <p
              key={vote.voteType}
              className="m-0 rounded-md border border-[rgba(255,255,255,0.08)] bg-[rgba(13,13,19,0.66)] px-2 py-1"
            >
              {vote.label} {vote.percentage}%
            </p>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {voteRows.map((vote) => (
            <button
              key={vote.voteType}
              type="button"
              onClick={() => onVoteClick(vote.voteType)}
              className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition duration-200 ${vote.buttonClassName} ${pressedVote === vote.voteType ? 'scale-[0.97]' : 'scale-100'}`}
            >
              {vote.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[rgba(255,255,255,0.1)] pt-3 text-xs text-[rgba(187,176,205,0.82)]">
        <p className="m-0">{story.commentCount} comments</p>
        <time dateTime={story.submittedAt}>
          {timestampFormatter.format(new Date(story.submittedAt))}
        </time>
      </div>

      <div className="mt-3">
        <Link
          to="/stories/$storyId"
          params={{ storyId: story.id }}
          className="noctara-story-link text-xs font-semibold tracking-[0.08em] uppercase"
        >
          Continue reading
        </Link>
      </div>
    </article>
  )
}
