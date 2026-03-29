import { Link, createFileRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'

import ProfileHeader from '#/components/noctara/profile/ProfileHeader'
import type { ProfileHeaderStats } from '#/components/noctara/profile/ProfileHeader'
import ProfileSpiritCard, {
  type SpiritSketchEntry,
} from '#/components/noctara/profile/ProfileSpiritCard'
import ProfileStoryCard from '#/components/noctara/profile/ProfileStoryCard'
import ProfileTabs, {
  type ProfileTabKey,
} from '#/components/noctara/profile/ProfileTabs'
import ProfileVoiceCard, {
  type VoiceEntry,
} from '#/components/noctara/profile/ProfileVoiceCard'
import { useStories } from '#/hooks/useStories'
import type { Story } from '#/services/stories'

export const Route = createFileRoute('/profile')({
  component: ProfilePage,
})

const voiceEntries: VoiceEntry[] = [
  {
    id: 'voice-1',
    title: 'Midnight confession from Ward C',
    duration: '03:42',
    mood: 'Whisper log',
  },
  {
    id: 'voice-2',
    title: 'Harbor static captured at 12:17 AM',
    duration: '05:09',
    mood: 'Field recording',
  },
  {
    id: 'voice-3',
    title: 'No reflection interview transcript',
    duration: '04:26',
    mood: 'Witness tape',
  },
]

const spiritSketchEntries: SpiritSketchEntry[] = [
  {
    id: 'sketch-1',
    title: 'Void Stag variant IV',
    category: 'Lost Soul',
    imageUrl: '/creatures/void-stag.svg',
    nature: 'Dark',
    stats: {
      energy: 88,
      intelligence: 71,
      power: 82,
      skill: 66,
    },
  },
  {
    id: 'sketch-2',
    title: 'Glass Revenant fragment',
    category: 'Mirror Wraith',
    imageUrl: '/creatures/glass-revenant.svg',
    nature: 'Neutral',
    stats: {
      energy: 62,
      intelligence: 89,
      power: 73,
      skill: 78,
    },
  },
  {
    id: 'sketch-3',
    title: 'Ash Seraph profile',
    category: 'Fallen Entity',
    imageUrl: '/creatures/ash-seraph.svg',
    nature: 'Dark',
    stats: {
      energy: 84,
      intelligence: 77,
      power: 91,
      skill: 59,
    },
  },
  {
    id: 'sketch-4',
    title: 'Pale Mimic anatomy sheet',
    category: 'Shapeshifter',
    imageUrl: '/creatures/pale-mimic.svg',
    nature: 'Light',
    stats: {
      energy: 68,
      intelligence: 83,
      power: 64,
      skill: 92,
    },
  },
]

type CommentLogEntry = {
  id: string
  postedAt: string
  sourceStory: string
  body: string
}

const commentEntries: CommentLogEntry[] = [
  {
    id: 'comment-1',
    postedAt: '2 hours ago',
    sourceStory: 'Footsteps Under Blackwater Pier',
    body: 'Cross-checked tide logs. The timing matches a dead-low window with no civilian traffic.',
  },
  {
    id: 'comment-2',
    postedAt: '7 hours ago',
    sourceStory: 'The Third Voice on Channel 9',
    body: 'Mapped the erased district names to archived utility routes. Pattern is too precise to ignore.',
  },
  {
    id: 'comment-3',
    postedAt: '1 day ago',
    sourceStory: 'No Reflection in Ward C',
    body: 'Recommend thermal pass at sunrise. Reflections shift exactly when chart date changes.',
  },
]

function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTabKey>('stories')
  const { data: stories = [], isPending, isError } = useStories()

  const profileStories = useMemo(() => stories.slice(0, 4), [stories])
  const stats = useMemo(
    () => createProfileStats(profileStories),
    [profileStories],
  )

  return (
    <div className="profile-page">
      <div className="profile-fog-layer" aria-hidden="true" />

      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between gap-3">
          <p className="m-0 text-[11px] font-semibold tracking-[0.22em] text-[rgba(188,170,211,0.72)] uppercase">
            Dark identity archive
          </p>

          <Link to="/" className="profile-back-link">
            Back to home
          </Link>
        </div>

        <ProfileHeader
          username="NightArchivist"
          bio="Field investigator of liminal sightings. I document unresolved encounters, archive witness tapes, and reconstruct entities from fragmented evidence."
          stats={stats}
        />

        <section className="profile-shell-panel mt-6 rounded-2xl p-2">
          <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />
        </section>

        <section className="mt-5">
          {activeTab === 'stories' ? (
            <StoriesTab stories={profileStories} isPending={isPending} isError={isError} />
          ) : null}

          {activeTab === 'comments' ? <CommentsTab comments={commentEntries} /> : null}

          {activeTab === 'voice-horror' ? <VoiceTab entries={voiceEntries} /> : null}

          {activeTab === 'spirit-sketch' ? (
            <SpiritSketchTab entries={spiritSketchEntries} />
          ) : null}
        </section>
      </main>
    </div>
  )
}

type StoriesTabProps = {
  stories: Story[]
  isPending: boolean
  isError: boolean
}

function StoriesTab({ stories, isPending, isError }: StoriesTabProps) {
  if (isPending) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="profile-card h-52 animate-pulse rounded-2xl"
          />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <p className="profile-card m-0 rounded-2xl p-4 text-sm text-[rgba(220,208,237,0.88)]">
        Stories are unavailable right now.
      </p>
    )
  }

  if (stories.length === 0) {
    return (
      <p className="profile-card m-0 rounded-2xl p-4 text-sm text-[rgba(220,208,237,0.88)]">
        No story files published yet.
      </p>
    )
  }

  return (
    <div className="space-y-3">
      {stories.map((story) => (
        <ProfileStoryCard key={story.id} story={story} />
      ))}
    </div>
  )
}

type CommentsTabProps = {
  comments: CommentLogEntry[]
}

function CommentsTab({ comments }: CommentsTabProps) {
  return (
    <div className="space-y-3">
      {comments.map((comment) => (
        <article key={comment.id} className="profile-card profile-hover-glow rounded-2xl p-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[rgba(192,176,214,0.8)]">
            <span className="font-semibold tracking-[0.08em] text-[rgba(230,219,245,0.9)] uppercase">
              {comment.postedAt}
            </span>
            <span>on</span>
            <span className="text-[rgba(219,205,237,0.9)]">{comment.sourceStory}</span>
          </div>

          <p className="mb-0 mt-2 text-sm leading-7 text-[rgba(216,204,230,0.88)]">
            {comment.body}
          </p>
        </article>
      ))}
    </div>
  )
}

type VoiceTabProps = {
  entries: VoiceEntry[]
}

function VoiceTab({ entries }: VoiceTabProps) {
  return (
    <div className="space-y-3">
      {entries.map((entry) => (
        <ProfileVoiceCard key={entry.id} entry={entry} />
      ))}
    </div>
  )
}

type SpiritSketchTabProps = {
  entries: SpiritSketchEntry[]
}

function SpiritSketchTab({ entries }: SpiritSketchTabProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {entries.map((entry) => (
        <ProfileSpiritCard key={entry.id} entry={entry} />
      ))}
    </div>
  )
}

function createProfileStats(stories: Story[]): ProfileHeaderStats {
  const totalStories = stories.length

  const totalVotesReceived = stories.reduce((total, story) => {
    return total + story.votes.real + story.votes.fiction + story.votes.unexplained
  }, 0)

  const totalComments = stories.reduce((total, story) => {
    return total + story.commentCount
  }, 0)

  const reputationScore = Math.round(
    totalStories * 37 + totalVotesReceived * 0.74 + totalComments * 1.28,
  )

  return {
    totalStories,
    totalVotesReceived,
    totalComments,
    reputationScore,
  }
}
