import { Skull } from 'lucide-react'

export type ProfileHeaderStats = {
  totalStories: number
  totalVotesReceived: number
  totalComments: number
  reputationScore: number
}

type ProfileHeaderProps = {
  username: string
  bio: string
  stats: ProfileHeaderStats
}

type StatItem = {
  label: string
  value: string
}

export default function ProfileHeader({
  username,
  bio,
  stats,
}: ProfileHeaderProps) {
  const statItems: StatItem[] = [
    { label: 'Total stories', value: String(stats.totalStories) },
    {
      label: 'Votes received',
      value: formatCompactNumber(stats.totalVotesReceived),
    },
    { label: 'Total comments', value: formatCompactNumber(stats.totalComments) },
    { label: 'Reputation score', value: stats.reputationScore.toLocaleString('en') },
  ]

  return (
    <header className="profile-header-shell overflow-hidden rounded-3xl p-6 sm:p-8">
      <div className="profile-header-fog" aria-hidden="true" />

      <div className="relative z-10 flex flex-wrap items-start gap-4 sm:items-center sm:gap-6">
        <div className="profile-avatar">
          <span>NA</span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="m-0 text-3xl font-bold tracking-tight text-[#f4edff] sm:text-4xl">
              {username}
            </h1>
            <span className="profile-verified-badge">
              <Skull size={13} aria-hidden="true" />
              Skull Head
            </span>
          </div>

          <p className="mb-0 mt-3 max-w-3xl text-sm leading-7 text-[rgba(216,206,231,0.86)] sm:text-base">
            {bio}
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {statItems.map((stat) => (
          <article key={stat.label} className="profile-stat-card rounded-xl px-4 py-3">
            <p className="m-0 text-[11px] font-semibold tracking-[0.12em] text-[rgba(196,179,219,0.76)] uppercase">
              {stat.label}
            </p>
            <p className="mb-0 mt-2 text-2xl font-semibold text-[#f4edff]">
              {stat.value}
            </p>
          </article>
        ))}
      </div>
    </header>
  )
}

function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)
}
