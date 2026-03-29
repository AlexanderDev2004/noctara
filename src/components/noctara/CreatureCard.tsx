type CreatureStats = {
  dread: number
  influence: number
  instability: number
}

export type CreatureEntry = {
  id: string
  title: string
  category: string
  imageUrl: string
  stats: CreatureStats
  heightClassName: string
}

type CreatureCardProps = {
  creature: CreatureEntry
  animationDelayMs?: number
}

const statMeta: Array<{
  key: keyof CreatureStats
  label: string
  colorClassName: string
}> = [
  {
    key: 'dread',
    label: 'Dread',
    colorClassName: 'bg-[linear-gradient(90deg,#8d2f42,#d1546a)]',
  },
  {
    key: 'influence',
    label: 'Influence',
    colorClassName: 'bg-[linear-gradient(90deg,#5f3c82,#a770e6)]',
  },
  {
    key: 'instability',
    label: 'Instability',
    colorClassName: 'bg-[linear-gradient(90deg,#885626,#e09a4f)]',
  },
]

export default function CreatureCard({
  creature,
  animationDelayMs = 0,
}: CreatureCardProps) {
  return (
    <article
      className={`creature-card group relative mb-5 break-inside-avoid overflow-hidden rounded-[1.25rem] ${creature.heightClassName}`}
      style={{ animationDelay: `${animationDelayMs}ms` }}
    >
      <img
        src={creature.imageUrl}
        alt={creature.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,6,9,0.12)_6%,rgba(6,6,9,0.45)_48%,rgba(6,6,9,0.95)_100%)] backdrop-blur-[1.2px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(206,117,145,0.28),transparent_56%),radial-gradient(circle_at_85%_22%,rgba(154,103,216,0.2),transparent_58%)] opacity-70 transition duration-300 group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="m-0 inline-flex rounded-full border border-[rgba(232,214,255,0.3)] bg-[rgba(34,24,44,0.74)] px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[rgba(233,222,246,0.9)] uppercase">
          {creature.category}
        </p>

        <h2 className="mb-0 mt-2 text-2xl leading-tight font-semibold tracking-tight text-[#f4ecff]">
          {creature.title}
        </h2>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {statMeta.map((stat, index) => {
            const value = clampToPercentage(creature.stats[stat.key])

            return (
              <div
                key={stat.key}
                className="rounded-md border border-[rgba(255,255,255,0.09)] bg-[rgba(12,11,17,0.74)] px-2 py-1.5"
              >
                <p className="m-0 text-[9px] font-semibold tracking-[0.08em] text-[rgba(210,196,228,0.84)] uppercase">
                  {stat.label}
                </p>
                <div className="creature-stat-track mt-1.5">
                  <span
                    className={`creature-stat-fill ${stat.colorClassName}`}
                    style={{
                      width: `${value}%`,
                      animationDelay: `${index * 70}ms`,
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </article>
  )
}

function clampToPercentage(value: number): number {
  if (value < 0) {
    return 0
  }

  if (value > 100) {
    return 100
  }

  return value
}
