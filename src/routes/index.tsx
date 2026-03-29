import { createFileRoute } from '@tanstack/react-router'
import { useMemo } from 'react'

import LeftSidebar from '#/components/noctara/LeftSidebar'
import RightSidebar from '#/components/noctara/RightSidebar'
import StoryCard from '#/components/noctara/StoryCard'
import { useStories } from '#/hooks/useStories'
import type { Story } from '#/services/stories'

export const Route = createFileRoute('/')({
  component: NoctaraHomePage,
})

function NoctaraHomePage() {
  const { data: stories = [], isPending, isError } = useStories()

  const trendingStories = useMemo(() => getTrendingStories(stories), [stories])
  const activeDiscussions = useMemo(
    () => getActiveDiscussions(stories),
    [stories],
  )

  return (
    <div className="noctara-app">
      <div className="noctara-fog-layer" aria-hidden="true" />

      <LeftSidebar />
      <RightSidebar
        trendingStories={trendingStories}
        activeDiscussions={activeDiscussions}
      />

      <div className="lg:ml-60 lg:mr-72">
        <main
          id="home"
          className="mx-auto w-full max-w-3xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-9"
        >
          <header className="noctara-panel rise-in relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(192,122,255,0.18),transparent_64%)]" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(177,65,96,0.2),transparent_64%)]" />

            <p className="m-0 text-[11px] font-semibold tracking-[0.24em] text-[rgba(190,165,219,0.74)] uppercase">
              Noctara investigations
            </p>
            <h1 className="display-title mb-0 mt-2 text-4xl leading-tight font-bold tracking-tight text-[#f5eeff] sm:text-5xl">
              Read, vote, and investigate after dark.
            </h1>
            <p className="mb-0 mt-4 max-w-2xl text-sm leading-7 text-[rgba(216,205,230,0.84)] sm:text-base">
              A premium horror feed for witness stories and mystery analysis.
              Every case stays focused on evidence, atmosphere, and community
              interpretation.
            </p>
          </header>

          <section className="mt-8">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="m-0 text-[11px] font-semibold tracking-[0.2em] text-[rgba(190,165,219,0.7)] uppercase">
                  Story feed
                </p>
                <h2 className="m-0 mt-1 text-2xl font-semibold tracking-tight text-[#f1e9fc] sm:text-3xl">
                  Ongoing Reports
                </h2>
              </div>

              <p className="m-0 text-xs text-[rgba(197,183,216,0.84)]">
                One vote per story: Real / Fiction / Unexplained.
              </p>
            </div>

            <div className="space-y-4">
              {isPending ? <FeedLoadingState /> : null}

              {isError ? (
                <p className="noctara-panel m-0 rounded-2xl p-4 text-sm text-[rgba(228,214,246,0.86)]">
                  We could not load stories right now. Please try again shortly.
                </p>
              ) : null}

              {!isPending && !isError && stories.length === 0 ? (
                <p className="noctara-panel m-0 rounded-2xl p-4 text-sm text-[rgba(228,214,246,0.86)]">
                  No reports have been filed yet.
                </p>
              ) : null}

              {!isPending && !isError
                ? stories.map((story, index) => (
                    <StoryCard
                      key={story.id}
                      story={story}
                      animationDelayMs={index * 70 + 70}
                    />
                  ))
                : null}
            </div>
          </section>

          <section className="mt-8 grid gap-4 sm:grid-cols-2">
            <article
              id="horror-map"
              className="noctara-panel rise-in rounded-2xl p-5"
              style={{ animationDelay: '140ms' }}
            >
              <p className="m-0 text-[11px] font-semibold tracking-[0.2em] text-[rgba(190,165,219,0.7)] uppercase">
                Horror map
              </p>
              <h3 className="m-0 mt-2 text-lg font-semibold text-[#f1e9fc]">
                Regional Pattern Tracking
              </h3>
              <p className="mb-0 mt-2 text-sm leading-7 text-[rgba(211,198,228,0.82)]">
                Plot activity by city and region only, protecting private
                addresses while revealing unsettling clusters.
              </p>
            </article>

            <article
              id="voice-horror"
              className="noctara-panel rise-in rounded-2xl p-5"
              style={{ animationDelay: '200ms' }}
            >
              <p className="m-0 text-[11px] font-semibold tracking-[0.2em] text-[rgba(190,165,219,0.7)] uppercase">
                Voice horror
              </p>
              <h3 className="m-0 mt-2 text-lg font-semibold text-[#f1e9fc]">
                Listen for Hidden Detail
              </h3>
              <p className="mb-0 mt-2 text-sm leading-7 text-[rgba(211,198,228,0.82)]">
                Collect whispered testimonies and compare audio anomalies with
                witness timelines.
              </p>
            </article>

            <article
              id="spirit-sketch"
              className="noctara-panel rise-in rounded-2xl p-5"
              style={{ animationDelay: '260ms' }}
            >
              <p className="m-0 text-[11px] font-semibold tracking-[0.2em] text-[rgba(190,165,219,0.7)] uppercase">
                Spirit sketch
              </p>
              <h3 className="m-0 mt-2 text-lg font-semibold text-[#f1e9fc]">
                Visual Reconstruction
              </h3>
              <p className="mb-0 mt-2 text-sm leading-7 text-[rgba(211,198,228,0.82)]">
                Turn eyewitness fragments into composite visuals that the
                community can challenge and refine.
              </p>
            </article>

            <article
              id="profile"
              className="noctara-panel rise-in rounded-2xl p-5"
              style={{ animationDelay: '320ms' }}
            >
              <p className="m-0 text-[11px] font-semibold tracking-[0.2em] text-[rgba(190,165,219,0.7)] uppercase">
                Profile
              </p>
              <h3 className="m-0 mt-2 text-lg font-semibold text-[#f1e9fc]">
                Investigator Reputation
              </h3>
              <p className="mb-0 mt-2 text-sm leading-7 text-[rgba(211,198,228,0.82)]">
                Build credibility by contributing clear evidence and thoughtful
                analysis, not vanity metrics.
              </p>
            </article>
          </section>
        </main>
      </div>
    </div>
  )
}

function FeedLoadingState() {
  return (
    <>
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="noctara-panel h-52 animate-pulse rounded-2xl"
        />
      ))}
    </>
  )
}

function getTrendingStories(stories: Story[]): Story[] {
  return [...stories].sort((a, b) => getTotalVotes(b) - getTotalVotes(a)).slice(0, 4)
}

function getActiveDiscussions(stories: Story[]): Story[] {
  return [...stories]
    .sort((a, b) => b.commentCount - a.commentCount)
    .slice(0, 4)
}

function getTotalVotes(story: Story): number {
  return story.votes.real + story.votes.fiction + story.votes.unexplained
}
