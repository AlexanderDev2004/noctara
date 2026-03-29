export type SpiritSketchEntry = {
  id: string
  title: string
  category: string
  imageUrl: string
  nature: 'Dark' | 'Light' | 'Neutral'
  stats: {
    energy: number
    intelligence: number
    power: number
    skill: number
  }
}

type ProfileSpiritCardProps = {
  entry: SpiritSketchEntry
}

const statOrder: Array<keyof SpiritSketchEntry['stats']> = [
  'energy',
  'intelligence',
  'power',
  'skill',
]

const natureClassName: Record<SpiritSketchEntry['nature'], string> = {
  Dark: 'border-[rgba(209,112,146,0.45)] bg-[rgba(102,39,63,0.44)] text-[rgba(247,210,225,0.9)]',
  Light:
    'border-[rgba(138,176,235,0.45)] bg-[rgba(50,72,111,0.42)] text-[rgba(218,233,255,0.9)]',
  Neutral:
    'border-[rgba(190,169,217,0.45)] bg-[rgba(65,54,84,0.44)] text-[rgba(230,219,245,0.9)]',
}

export default function ProfileSpiritCard({ entry }: ProfileSpiritCardProps) {
  return (
    <article className="profile-card profile-hover-glow overflow-hidden rounded-2xl">
      <div className="relative h-44">
        <img
          src={entry.imageUrl}
          alt={entry.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,10,0.05)_25%,rgba(7,7,10,0.9)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 p-3">
          <p className="m-0 text-[11px] font-semibold tracking-[0.1em] text-[rgba(205,190,225,0.84)] uppercase">
            {entry.category}
          </p>
          <h2 className="m-0 mt-1 text-lg font-semibold tracking-tight text-[#f3ebff]">
            {entry.title}
          </h2>
        </div>
      </div>

      <div className="p-3.5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="m-0 text-[11px] font-semibold tracking-[0.12em] text-[rgba(194,176,215,0.76)] uppercase">
            Power grid
          </p>
          <span
            className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] uppercase ${natureClassName[entry.nature]}`}
          >
            {entry.nature}
          </span>
        </div>

        <div className="space-y-2">
          {statOrder.map((key, index) => (
            <div key={key}>
              <div className="mb-1 flex items-center justify-between gap-2 text-[11px] text-[rgba(205,190,225,0.84)]">
                <span className="font-semibold tracking-[0.08em] uppercase">{key}</span>
                <span>{entry.stats[key]}</span>
              </div>

              <div className="profile-power-track">
                <span
                  className="profile-power-fill"
                  style={{
                    width: `${clampPercent(entry.stats[key])}%`,
                    animationDelay: `${index * 70}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

function clampPercent(value: number): number {
  if (value < 0) {
    return 0
  }

  if (value > 100) {
    return 100
  }

  return value
}
