import { Link } from '@tanstack/react-router'
import {
  Flame,
  House,
  MapPinned,
  Mic2,
  Sparkles,
  UserRound,
  type LucideIcon,
} from 'lucide-react'

type NavItem = {
  label: string
  icon: LucideIcon
  href?: string
  to?: '/' | '/spirit-sketch' | '/profile'
}

const navigation: NavItem[] = [
  { label: 'Home', to: '/', icon: House },
  { label: 'Trending', href: '#trending', icon: Flame },
  { label: 'Horror Map', href: '#horror-map', icon: MapPinned },
  { label: 'Voice Horror', href: '#voice-horror', icon: Mic2 },
  { label: 'Spirit Sketch', to: '/spirit-sketch', icon: Sparkles },
  { label: 'Profile', to: '/profile', icon: UserRound },
]

export default function LeftSidebar() {
  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:block lg:w-60 lg:border-r lg:border-[rgba(239,221,255,0.12)] lg:bg-[rgba(6,6,9,0.78)] lg:backdrop-blur-xl">
        <div className="flex h-full flex-col px-4 pb-8 pt-7">
          <div className="px-2 pb-6">
            <p className="m-0 text-[11px] font-semibold tracking-[0.26em] text-[rgba(186,158,214,0.74)] uppercase">
              Horror Community
            </p>
            <p className="m-0 mt-2 text-3xl font-semibold tracking-tight text-[#f5ecff]">
              Noctara
            </p>
          </div>

          <nav className="space-y-1.5" aria-label="Primary">
            {navigation.map((item) => {
              const Icon = item.icon

              if (item.to) {
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="noctara-nav-link"
                    activeProps={{ className: 'noctara-nav-link is-active' }}
                  >
                    <Icon size={18} aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                )
              }

              return (
                <a
                  key={item.label}
                  href={item.href ?? '#'}
                  className="noctara-nav-link"
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              )
            })}
          </nav>

          <div className="mt-auto noctara-panel rounded-2xl px-4 py-3">
            <p className="m-0 text-xs font-semibold tracking-[0.2em] text-[rgba(186,158,214,0.72)] uppercase">
              Tonight
            </p>
            <p className="mb-0 mt-2 text-sm leading-6 text-[rgba(233,224,245,0.8)]">
              Stay curious, verify carefully, and protect witness privacy.
            </p>
          </div>
        </div>
      </aside>

      <div className="sticky top-0 z-50 border-b border-[rgba(239,221,255,0.12)] bg-[rgba(6,6,9,0.88)] px-4 py-3 backdrop-blur-lg lg:hidden">
        <div className="flex items-end justify-between gap-3">
          <p className="m-0 text-2xl font-semibold tracking-tight text-[#f5ecff]">
            Noctara
          </p>
          <p className="m-0 text-[10px] font-semibold tracking-[0.24em] text-[rgba(186,158,214,0.72)] uppercase">
            Night Feed
          </p>
        </div>

        <nav className="noctara-soft-scroll mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Primary">
          {navigation.map((item) => {
            const Icon = item.icon

            if (item.to) {
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(202,172,232,0.32)] bg-[rgba(42,22,56,0.52)] px-3 py-1.5 text-xs font-semibold text-[#f0e8fc] no-underline"
                  activeProps={{
                    className:
                      'inline-flex items-center gap-1.5 rounded-full border border-[rgba(202,172,232,0.52)] bg-[rgba(58,30,82,0.74)] px-3 py-1.5 text-xs font-semibold text-[#f8f1ff] no-underline',
                  }}
                >
                  <Icon size={14} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              )
            }

            return (
              <a
                key={item.label}
                href={item.href ?? '#'}
                className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,255,255,0.14)] bg-[rgba(15,15,22,0.66)] px-3 py-1.5 text-xs font-semibold text-[rgba(233,224,245,0.86)] no-underline"
              >
                <Icon size={14} aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            )
          })}
        </nav>
      </div>
    </>
  )
}
