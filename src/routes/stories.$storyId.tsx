import { Link, createFileRoute } from '@tanstack/react-router'
import { useMemo, useState, type ReactNode } from 'react'

import CommentThread, { type ThreadComment } from '#/components/noctara/CommentThread'
import StoryVotePanel from '#/components/noctara/StoryVotePanel'
import { useStories } from '#/hooks/useStories'
import type { Story } from '#/services/stories'

export const Route = createFileRoute('/stories/$storyId')({
  component: StoryReadingPage,
})

const postedAtFormatter = new Intl.DateTimeFormat('en', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

function StoryReadingPage() {
  const { storyId } = Route.useParams()
  const [isHorrorMode, setIsHorrorMode] = useState(true)
  const { data: stories = [], isPending, isError } = useStories()

  const story = useMemo(
    () => stories.find((candidate) => candidate.id === storyId),
    [stories, storyId],
  )

  if (isPending) {
    return (
      <ReaderShell isHorrorMode={isHorrorMode}>
        <main className="reader-main px-4 pb-12 pt-8 sm:px-6 lg:px-8">
          <div className="reader-column reader-block h-48 animate-pulse rounded-2xl" />
        </main>
      </ReaderShell>
    )
  }

  if (isError || !story) {
    return (
      <ReaderShell isHorrorMode={isHorrorMode}>
        <main className="reader-main px-4 pb-12 pt-8 sm:px-6 lg:px-8">
          <section className="reader-column reader-block rounded-2xl p-6">
            <h1 className="m-0 text-2xl font-semibold tracking-tight text-[#f1e9fc]">
              Story unavailable
            </h1>
            <p className="mb-0 mt-3 text-sm leading-7 text-[rgba(212,201,226,0.84)]">
              We could not open this report right now.
            </p>
            <Link to="/" className="reader-back-link mt-5 inline-flex">
              Return to feed
            </Link>
          </section>
        </main>
      </ReaderShell>
    )
  }

  const comments = getCommentThreads(story)

  return (
    <ReaderShell isHorrorMode={isHorrorMode}>
      <main className="reader-main px-4 pb-14 pt-7 sm:px-6 lg:px-8 lg:pt-10">
        <article className="reader-column">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <Link to="/" className="reader-back-link">
              Back to story feed
            </Link>

            <button
              type="button"
              aria-pressed={isHorrorMode}
              onClick={() => setIsHorrorMode((value) => !value)}
              className={`reader-mode-toggle ${isHorrorMode ? 'is-active' : ''}`}
            >
              Horror mode: {isHorrorMode ? 'on' : 'off'}
              <span className="reader-ambient-indicator">
                {isHorrorMode ? 'ambient active' : 'ambient low'}
              </span>
            </button>
          </div>

          <header className="reader-block rounded-3xl px-6 py-7 sm:px-8 sm:py-9">
            <p className="m-0 text-[11px] font-semibold tracking-[0.2em] text-[rgba(192,171,216,0.72)] uppercase">
              Story file
            </p>
            <h1 className="display-title mb-0 mt-2 text-4xl leading-tight font-bold tracking-tight text-[#f4edff] sm:text-5xl">
              {story.title}
            </h1>
            <p className="mb-0 mt-4 text-sm leading-7 text-[rgba(212,201,226,0.84)]">
              By {story.author} · {postedAtFormatter.format(new Date(story.submittedAt))}
              {' · '}
              {story.location.city}, {story.location.region}
            </p>
          </header>

          <section className="reader-content mt-6 rounded-3xl px-6 py-7 sm:px-8 sm:py-9">
            {story.content.map((paragraph, index) => (
              <p key={`${story.id}-paragraph-${index}`}>{paragraph}</p>
            ))}
          </section>

          <section className="mt-7 space-y-5">
            <StoryVotePanel votes={story.votes} />

            <section className="reader-block rounded-2xl p-5 sm:p-6">
              <div className="mb-4 flex items-end justify-between gap-3">
                <div>
                  <p className="m-0 text-[11px] font-semibold tracking-[0.2em] text-[rgba(192,171,216,0.72)] uppercase">
                    Discussion
                  </p>
                  <h2 className="m-0 mt-1 text-xl font-semibold text-[#f1e9fc]">
                    Threaded replies
                  </h2>
                </div>
                <p className="m-0 text-xs text-[rgba(200,186,220,0.84)]">
                  {story.commentCount} comments
                </p>
              </div>

              <CommentThread comments={comments} creatorCanPin />
            </section>
          </section>
        </article>
      </main>
    </ReaderShell>
  )
}

type ReaderShellProps = {
  isHorrorMode: boolean
  children: ReactNode
}

function ReaderShell({ isHorrorMode, children }: ReaderShellProps) {
  return (
    <div className={`reader-page ${isHorrorMode ? 'is-horror-mode' : ''}`}>
      {isHorrorMode ? <div className="reader-fog-layer" aria-hidden="true" /> : null}
      {children}
    </div>
  )
}

function getCommentThreads(story: Story): ThreadComment[] {
  return [
    {
      id: `${story.id}-comment-1`,
      author: 'NightArchivist',
      postedAt: '18 min ago',
      likeCount: 158,
      isPinnedByCreator: true,
      text: `This lines up with two older reports from ${story.location.city}. The rhythm detail feels too specific to fake.`,
      replies: [
        {
          id: `${story.id}-comment-1-reply-1`,
          author: 'SignalWarden',
          postedAt: '11 min ago',
          likeCount: 12,
          text: 'Agreed. The timing pattern repeats in archived logs from last winter.',
        },
      ],
    },
    {
      id: `${story.id}-comment-2`,
      author: 'ColdLantern',
      postedAt: '33 min ago',
      likeCount: 34,
      isEdited: true,
      text: 'Could be staged, but the location details are consistent with known closures in the district.',
      replies: [
        {
          id: `${story.id}-comment-2-reply-1`,
          author: 'MapCipher',
          postedAt: '27 min ago',
          likeCount: 9,
          text: 'I marked this in Horror Map. Same zone had unexplained audio last month.',
          replies: [
            {
              id: `${story.id}-comment-2-reply-1-reply-1`,
              author: 'ColdLantern',
              postedAt: '21 min ago',
              likeCount: 4,
              text: 'Drop the map pin ID if you can. I want to compare timestamps.',
            },
          ],
        },
      ],
    },
  ]
}
