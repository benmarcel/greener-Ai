
import React, { useState } from 'react';
import type { Tip, User } from '../../types';
import { tipService } from '../../services/tipService';
import { useAuth } from '../../hooks/useAuth';

interface TipCardProps {
  tip: Tip;
  onUpdate?: () => void;
}

const TipCard: React.FC<TipCardProps> = ({ tip, onUpdate }) => {
  const { user } = useAuth();

  const [isLiked, setIsLiked] = useState(
    tip.likedBy.includes(user?.id || '')
  );
  const [likes, setLikes] = useState(tip.likes);
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const author = tip.authorId as User;

  const categoryLabels: Record<string, string> = {
    soil: 'Soil Health',
    composting: 'Composting',
    pests: 'Pest Control',
    climate: 'Climate Action',
    water: 'Water Conservation',
  };

  const categoryIcons: Record<string, string> = {
    soil: 'grass',
    composting: 'compost',
    pests: 'pest_control',
    climate: 'public',
    water: 'water_drop',
  };

  const handleLike = async () => {
    try {
      const response = await tipService.likeTip(tip._id);

      if (
        typeof response === 'object' &&
        response !== null &&
        'isLiked' in response &&
        'likes' in response &&
        typeof response.isLiked === 'boolean' &&
        typeof response.likes === 'number'
      ) {
        setIsLiked(response.isLiked);
        setLikes(response.likes);
      }
    } catch (error) {
      console.error('Error liking tip:', error);
    }
  };

  const handleAddComment = async () => {
    if (!comment.trim()) return;

    setSubmitting(true);

    try {
      await tipService.addComment(tip._id, comment);
      setComment('');

      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const formattedDate = new Date(tip.createdAt).toLocaleDateString(
    undefined,
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }
  );

  return (
    <article className="group flex flex-col rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">

      {/* Category and AI label */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-light-secondary-container px-3 py-1.5 text-label-sm font-semibold text-light-on-secondary-container">
          <span className="material-symbols-outlined text-base">
            {categoryIcons[tip.category] || 'eco'}
          </span>
          {categoryLabels[tip.category] || tip.category}
        </span>

        {tip.isAIGenerated && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant px-3 py-1.5 text-label-sm text-light-on-surface-variant">
            <span className="material-symbols-outlined text-base">
              auto_awesome
            </span>
            AI Generated
          </span>
        )}
      </div>

      {/* Title and author */}
      <div className="mb-4">
        <h3 className="mb-3 font-headline text-headline-md text-light-on-surface">
          {tip.title}
        </h3>

        <div className="flex flex-wrap items-center gap-2 text-body-sm text-light-on-surface-variant">
          <span className="material-symbols-outlined text-lg">
            account_circle
          </span>

          <span className="font-medium text-light-on-surface">
            {typeof author === 'object' ? author.name : 'User'}
          </span>

          <span className="text-light-outline">·</span>

          <time dateTime={new Date(tip.createdAt).toISOString()}>
            {formattedDate}
          </time>
        </div>
      </div>

      {/* Tip content */}
      <p className="mb-5 whitespace-pre-wrap text-body-md leading-relaxed text-light-on-surface-variant">
        {tip.content}
      </p>

      {/* Tags */}
      {tip.tags.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {tip.tags.map((tag, index) => (
            <span
              key={index}
              className="rounded-md bg-light-surface-container px-2.5 py-1 text-label-sm text-light-on-surface-variant"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="mt-auto flex items-center justify-between border-t border-light-outline-variant/60 pt-4">
        <button
          type="button"
          onClick={handleLike}
          aria-pressed={isLiked}
          aria-label={isLiked ? 'Unlike tip' : 'Like tip'}
          className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-label-lg transition-colors ${
            isLiked
              ? 'bg-light-secondary-container text-light-primary'
              : 'text-light-on-surface-variant hover:bg-light-surface-container'
          }`}
        >
          <span className="material-symbols-outlined">
            {isLiked ? 'favorite' : 'favorite_border'}
          </span>
          <span>{likes}</span>
        </button>

        <button
          type="button"
          onClick={() => setShowComments(!showComments)}
          aria-expanded={showComments}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-label-lg text-light-on-surface-variant transition-colors hover:bg-light-surface-container"
        >
          <span className="material-symbols-outlined">
            forum
          </span>
          <span>{tip.comments.length} Comments</span>
          <span className="material-symbols-outlined text-base">
            {showComments ? 'expand_less' : 'expand_more'}
          </span>
        </button>
      </div>

      {/* Comments */}
      {showComments && (
        <section className="mt-5 border-t border-light-outline-variant/60 pt-5">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="font-headline text-title-lg text-light-on-surface">
              Conversation
            </h4>

            <span className="text-label-sm text-light-on-surface-variant">
              {tip.comments.length} comments
            </span>
          </div>

          <div className="mb-5 space-y-3">
            {tip.comments.length === 0 ? (
              <div className="rounded-xl bg-light-surface-container p-4 text-center">
                <span className="material-symbols-outlined mb-2 text-2xl text-light-primary">
                  chat_bubble_outline
                </span>
                <p className="text-body-sm text-light-on-surface-variant">
                  No comments yet. Start the conversation.
                </p>
              </div>
            ) : (
              tip.comments.map((item, index) => {
                const commentUser = item.userId as User;

                return (
                  <div
                    key={index}
                    className="rounded-xl bg-light-surface-container p-4"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <span className="material-symbols-outlined text-xl text-light-primary">
                        account_circle
                      </span>

                      <span className="text-label-lg font-semibold text-light-on-surface">
                        {typeof commentUser === 'object'
                          ? commentUser.name
                          : 'User'}
                      </span>

                      <span className="text-label-sm text-light-on-surface-variant">
                        · {new Date(item.date).toLocaleDateString()}
                      </span>
                    </div>

                    <p className="text-body-sm leading-relaxed text-light-on-surface-variant">
                      {item.text}
                    </p>
                  </div>
                );
              })
            )}
          </div>

          {/* Add comment */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
              placeholder="Add something to the conversation..."
              aria-label="Write a comment"
              className="min-w-0 flex-1 rounded-xl border border-light-outline-variant bg-light-surface px-4 py-3 text-body-sm text-light-on-surface outline-none transition-all placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20"
            />

            <button
              type="button"
              onClick={handleAddComment}
              disabled={submitting || !comment.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-light-primary px-5 py-3 text-label-lg font-semibold text-light-on-primary transition-colors hover:bg-light-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-lg">
                send
              </span>
              {submitting ? 'Posting...' : 'Post'}
            </button>
          </div>
        </section>
      )}
    </article>
  );
};

export default TipCard;
