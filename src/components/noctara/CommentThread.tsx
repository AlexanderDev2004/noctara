import {
  EllipsisVertical,
  MessageCircleReply,
  Pin,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'

export type ThreadComment = {
  id: string
  author: string
  postedAt: string
  text: string
  likeCount?: number
  isEdited?: boolean
  isPinnedByCreator?: boolean
  replies?: ThreadComment[]
}

type CommentThreadProps = {
  comments: ThreadComment[]
  creatorCanPin?: boolean
}

export default function CommentThread({
  comments,
  creatorCanPin = true,
}: CommentThreadProps) {
  const [pinnedCommentId, setPinnedCommentId] = useState<string | null>(
    comments.find((comment) => comment.isPinnedByCreator)?.id ?? null,
  )

  const rootComments = useMemo(
    () => sortRootCommentsByPin(comments, pinnedCommentId),
    [comments, pinnedCommentId],
  )

  function onTogglePin(commentId: string) {
    if (!creatorCanPin) {
      return
    }

    setPinnedCommentId((current) => (current === commentId ? null : commentId))
  }

  return (
    <div className="space-y-3">
      {rootComments.map((comment) => (
        <CommentNode
          key={comment.id}
          comment={comment}
          depth={0}
          pinnedCommentId={pinnedCommentId}
          creatorCanPin={creatorCanPin}
          onTogglePin={onTogglePin}
        />
      ))}
    </div>
  )
}

type CommentNodeProps = {
  comment: ThreadComment
  depth: number
  pinnedCommentId: string | null
  creatorCanPin: boolean
  onTogglePin: (commentId: string) => void
}

function CommentNode({
  comment,
  depth,
  pinnedCommentId,
  creatorCanPin,
  onTogglePin,
}: CommentNodeProps) {
  const isPinned = pinnedCommentId === comment.id
  const showPinAction = creatorCanPin && depth === 0
  const authorHandle = `@${comment.author}`

  return (
    <article
      className={`rounded-xl border p-3 ${isPinned ? 'border-[rgba(186,129,238,0.45)] bg-[rgba(39,23,54,0.58)] shadow-[0_0_22px_rgba(143,88,203,0.18)]' : 'border-[rgba(255,255,255,0.1)] bg-[rgba(11,11,16,0.72)]'}`}
      style={{ marginLeft: depth > 0 ? `${depth * 0.95}rem` : undefined }}
    >
      <div className="flex gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(31,31,42,0.9)] text-xs font-semibold text-[rgba(226,213,244,0.9)]">
          {getAuthorInitials(comment.author)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                <span className="font-semibold text-[rgba(236,225,248,0.95)]">
                  {authorHandle}
                </span>
                <span className="text-[rgba(195,181,214,0.78)]">
                  {comment.postedAt}
                  {comment.isEdited ? ' (edited)' : ''}
                </span>
              </p>

              {isPinned ? (
                <p className="m-0 mt-1 inline-flex items-center gap-1 rounded-full border border-[rgba(186,129,238,0.46)] bg-[rgba(83,43,118,0.34)] px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-[rgba(236,224,251,0.9)] uppercase">
                  <Pin size={11} aria-hidden="true" />
                  Pinned by creator
                </p>
              ) : null}
            </div>

            <button
              type="button"
              aria-label="Comment options"
              className="rounded-full border border-transparent p-1.5 text-[rgba(199,186,217,0.82)] transition hover:border-[rgba(255,255,255,0.14)] hover:text-[rgba(236,225,248,0.95)]"
            >
              <EllipsisVertical size={16} aria-hidden="true" />
            </button>
          </div>

          <p className="mb-0 mt-2 text-sm leading-7 text-[rgba(222,211,236,0.9)]">
            {comment.text}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-1 text-xs text-[rgba(200,186,220,0.88)]">
            <CommentActionButton icon={<ThumbsUp size={14} aria-hidden="true" />}>
              {comment.likeCount ?? 0}
            </CommentActionButton>

            <CommentActionButton icon={<ThumbsDown size={14} aria-hidden="true" />}>
              Dislike
            </CommentActionButton>

            <CommentActionButton
              icon={<MessageCircleReply size={14} aria-hidden="true" />}
            >
              Balas
            </CommentActionButton>

            {showPinAction ? (
              <CommentActionButton
                icon={<Pin size={14} aria-hidden="true" />}
                onClick={() => onTogglePin(comment.id)}
                isActive={isPinned}
              >
                {isPinned ? 'Unpin' : 'Pin'}
              </CommentActionButton>
            ) : null}
          </div>
        </div>
      </div>

      {comment.replies && comment.replies.length > 0 ? (
        <div className="mt-3 border-l border-[rgba(255,255,255,0.08)] pl-3">
          {comment.replies.map((reply) => (
            <CommentNode
              key={reply.id}
              comment={reply}
              depth={depth + 1}
              pinnedCommentId={pinnedCommentId}
              creatorCanPin={creatorCanPin}
              onTogglePin={onTogglePin}
            />
          ))}
        </div>
      ) : null}
    </article>
  )
}

type CommentActionButtonProps = {
  icon: ReactNode
  children: ReactNode
  onClick?: () => void
  isActive?: boolean
}

function CommentActionButton({
  icon,
  children,
  onClick,
  isActive = false,
}: CommentActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 transition ${isActive ? 'border-[rgba(186,129,238,0.5)] bg-[rgba(73,42,101,0.42)] text-[rgba(236,224,251,0.92)]' : 'border-transparent bg-transparent text-[rgba(200,186,220,0.88)] hover:border-[rgba(255,255,255,0.14)] hover:bg-[rgba(255,255,255,0.04)] hover:text-[rgba(236,225,248,0.95)]'}`}
    >
      {icon}
      <span>{children}</span>
    </button>
  )
}

function sortRootCommentsByPin(
  comments: ThreadComment[],
  pinnedCommentId: string | null,
): ThreadComment[] {
  return [...comments].sort((commentA, commentB) => {
    if (commentA.id === pinnedCommentId) {
      return -1
    }

    if (commentB.id === pinnedCommentId) {
      return 1
    }

    return 0
  })
}

function getAuthorInitials(author: string): string {
  const tokens = author
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .slice(0, 2)

  if (tokens.length === 0) {
    return '?'
  }

  return tokens.map((token) => token[0]?.toUpperCase() ?? '').join('')
}
