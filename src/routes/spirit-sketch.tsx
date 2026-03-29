import { Link, createFileRoute } from '@tanstack/react-router'

import CreatureCard, { type CreatureEntry } from '#/components/noctara/CreatureCard'

export const Route = createFileRoute('/spirit-sketch')({
  component: SpiritSketchPage,
})

const creatureArchive: CreatureEntry[] = [
  {
    id: 'void-stag',
    title: 'The Void Stag',
    category: 'Lost Soul',
    imageUrl: '/creatures/void-stag.svg',
    stats: { dread: 86, influence: 72, instability: 41 },
    heightClassName: 'h-[24rem] sm:h-[26rem]',
  },
  {
    id: 'rail-watcher',
    title: 'Rail Watcher',
    category: 'Urban Demon',
    imageUrl: '/creatures/rail-watcher.svg',
    stats: { dread: 79, influence: 68, instability: 58 },
    heightClassName: 'h-[19rem] sm:h-[21rem]',
  },
  {
    id: 'wall-weeper',
    title: 'Wall Weeper',
    category: 'Residual Echo',
    imageUrl: '/creatures/wall-weeper.svg',
    stats: { dread: 67, influence: 52, instability: 74 },
    heightClassName: 'h-[23rem] sm:h-[25rem]',
  },
  {
    id: 'bell-shade',
    title: 'Bell Shade',
    category: 'Ritual-Born',
    imageUrl: '/creatures/bell-shade.svg',
    stats: { dread: 82, influence: 77, instability: 63 },
    heightClassName: 'h-[20rem] sm:h-[22rem]',
  },
  {
    id: 'lake-mouth',
    title: 'Lake Mouth',
    category: 'Waterbound',
    imageUrl: '/creatures/lake-mouth.svg',
    stats: { dread: 73, influence: 61, instability: 89 },
    heightClassName: 'h-[25rem] sm:h-[27rem]',
  },
  {
    id: 'ash-seraph',
    title: 'Ash Seraph',
    category: 'Fallen Entity',
    imageUrl: '/creatures/ash-seraph.svg',
    stats: { dread: 91, influence: 84, instability: 44 },
    heightClassName: 'h-[21rem] sm:h-[23rem]',
  },
  {
    id: 'glass-revenant',
    title: 'Glass Revenant',
    category: 'Mirror Wraith',
    imageUrl: '/creatures/glass-revenant.svg',
    stats: { dread: 76, influence: 66, instability: 71 },
    heightClassName: 'h-[24rem] sm:h-[26rem]',
  },
  {
    id: 'choir-of-thorns',
    title: 'Choir of Thorns',
    category: 'Swarm Spirit',
    imageUrl: '/creatures/choir-of-thorns.svg',
    stats: { dread: 84, influence: 88, instability: 57 },
    heightClassName: 'h-[22rem] sm:h-[24rem]',
  },
  {
    id: 'pale-mimic',
    title: 'Pale Mimic',
    category: 'Shapeshifter',
    imageUrl: '/creatures/pale-mimic.svg',
    stats: { dread: 88, influence: 63, instability: 79 },
    heightClassName: 'h-[20rem] sm:h-[22rem]',
  },
]

function SpiritSketchPage() {
  return (
    <div className="creature-gallery-page">
      <div className="creature-gallery-fog" aria-hidden="true" />

      <main className="mx-auto w-full max-w-[1200px] px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-10">
        <header className="creature-gallery-header rounded-3xl px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="m-0 text-[11px] font-semibold tracking-[0.24em] text-[rgba(187,162,214,0.74)] uppercase">
                Mysterious archive
              </p>
              <h1 className="display-title mb-0 mt-2 text-4xl leading-tight font-bold tracking-tight text-[#f4ebff] sm:text-5xl">
                Noctara Creature Gallery
              </h1>
            </div>

            <Link to="/" className="creature-back-link">
              Back to home
            </Link>
          </div>

          <p className="mb-0 mt-4 max-w-3xl text-sm leading-7 text-[rgba(214,203,229,0.82)] sm:text-base">
            A curated spirit archive built for late-night investigation. Hover
            each card to reveal deeper atmospheric detail and threat preview.
          </p>
        </header>

        <section
          className="creature-masonry mt-7 columns-1 gap-5 sm:columns-2 xl:columns-3"
          aria-label="Horror creature gallery"
        >
          {creatureArchive.map((creature, index) => (
            <CreatureCard
              key={creature.id}
              creature={creature}
              animationDelayMs={index * 70 + 60}
            />
          ))}
        </section>
      </main>
    </div>
  )
}
