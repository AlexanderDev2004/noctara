import { useQuery } from '@tanstack/react-query'
import { Effect } from 'effect'

import { fetchStories } from '#/services/stories'

const storiesQueryKey = ['stories'] as const

export function useStories() {
  return useQuery({
    queryKey: storiesQueryKey,
    queryFn: () => Effect.runPromise(fetchStories),
  })
}
