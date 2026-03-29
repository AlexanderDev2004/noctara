import axios from 'axios'
import { Effect } from 'effect'

import { api } from './api'

export type Story = {
  id: string
  title: string
  author: string
  excerpt: string
  content: string[]
  tags: string[]
  location: {
    city: string
    region: string
  }
  submittedAt: string
  commentCount: number
  votes: {
    real: number
    fiction: number
    unexplained: number
  }
}

const storiesPath = '/stories.json'

function toStoryFetchError(error: unknown): Error {
  if (axios.isAxiosError(error) && error.response) {
    return new Error(`Failed to fetch stories (${error.response.status})`, {
      cause: error,
    })
  }

  return new Error('Failed to fetch stories', { cause: error })
}

export const fetchStories = Effect.tryPromise({
  try: async () => {
    const response = await api.get<Story[]>(storiesPath)
    return response.data
  },
  catch: toStoryFetchError,
})
