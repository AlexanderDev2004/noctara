import { useState } from 'react'

import type { Story } from '#/services/stories'

type VoteType = keyof Story['votes']

type StoryVotePanelProps = {
  votes: Story['votes']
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
    barClassName: 'bg-[linear-gradient(90deg,#2f7f52,#56c07f)]',
    buttonClassName:
      'border-[rgba(96,191,128,0.45)] bg-[rgba(35,92,59,0.36)] text-[#d9f5e2] hover:shadow-[0_0_18px_rgba(82,207,126,0.28)]',
  },
  fiction: {
    label: 'Fiction',
    barClassName: 'bg-[linear-gradient(90deg,#5e397b,#9f64db)]',
    buttonClassName:
      'border-[rgba(159,100,219,0.45)] bg-[rgba(68,44,95,0.36)] text-[#e9dcfb] hover:shadow-[0_0_18px_rgba(159,100,219,0.3)]',
  },
  unexplained: {
    label: 'Unexplained',
    barClassName: 'bg-[linear-gradient(90deg,#8c5224,#e48a42)]',
    buttonClassName:
      'border-[rgba(228,138,66,0.5)] bg-[rgba(118,73,37,0.36)] text-[#fbe4cf] hover:shadow-[0_0_18px_rgba(232,141,67,0.3)]',
  },
}

export default function StoryVotePanel({ votes }: StoryVotePanelProps) {
  const [pressedVote, setPressedVote] = useState<VoteType | null>(null)

  const totalVotes = votes.real + votes.fiction + votes.unexplained || 1

  const voteRows = voteOrder.map((voteType) => {
    const count = votes[voteType]
    const percentage = Math.round((count / totalVotes) * 100)

    return {
      voteType,
      count,
      percentage,
      ...voteStyles[voteType],
    }
  })

  function onVoteClick(voteType: VoteType) {
    setPressedVote(voteType)
    window.setTimeout(() => setPressedVote(null), 180)
  }

  return (
    <section className="reader-block">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="m-0 text-lg font-semibold text-[#f1ebfa]">Community Vote</h2>
        <p className="m-0 text-xs text-[rgba(200,186,220,0.84)]">{totalVotes} votes</p>
      </div>

      <div className="flex h-2 overflow-hidden rounded-full bg-[rgba(255,255,255,0.08)]">
        {voteRows.map((vote, index) => (
          <span
            key={vote.voteType}
            className={`reader-vote-segment ${vote.barClassName}`}
            style={{
              width: `${vote.percentage}%`,
              animationDelay: `${index * 60}ms`,
            }}
          />
        ))}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold tracking-[0.08em] text-[rgba(210,198,227,0.86)] uppercase">
        {voteRows.map((vote) => (
          <p
            key={vote.voteType}
            className="m-0 rounded-md border border-[rgba(255,255,255,0.08)] bg-[rgba(13,13,18,0.72)] px-2 py-1"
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
    </section>
  )
}
