import { Play } from 'lucide-react'

export type VoiceEntry = {
  id: string
  title: string
  duration: string
  mood: string
}

type ProfileVoiceCardProps = {
  entry: VoiceEntry
}

export default function ProfileVoiceCard({ entry }: ProfileVoiceCardProps) {
  return (
    <article className="profile-card profile-hover-glow flex items-center justify-between gap-4 rounded-2xl p-4">
      <div className="min-w-0">
        <p className="m-0 text-[11px] font-semibold tracking-[0.12em] text-[rgba(194,176,215,0.76)] uppercase">
          {entry.mood}
        </p>
        <h2 className="m-0 mt-1 truncate text-lg font-semibold tracking-tight text-[#f2ebfb]">
          {entry.title}
        </h2>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <p className="m-0 text-xs text-[rgba(194,178,215,0.8)]">{entry.duration}</p>
        <button type="button" className="profile-voice-play" aria-label={`Play ${entry.title}`}>
          <Play size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
