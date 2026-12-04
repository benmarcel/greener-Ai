
import React, { useState } from 'react';
import { tipService } from '../../services/tipService';
import Button from '../common/Button';
import Toast from '../common/Toast';

interface TipFormProps {
  onSuccess: () => void;
  onCancel?: () => void;
}

const TipForm: React.FC<TipFormProps> = ({ onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'composting',
    tags: '',
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');
  const [status, setStatus] = useState<
    'success' | 'error' | 'info' | 'warning'
  >('info');

  const onClose = () => {
    setToast('');
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.SubmitEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setToast('');
    setLoading(true);

    try {
      const tags = formData.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag) => tag);

      await tipService.createTip({
        title: formData.title,
        content: formData.content,
        category: formData.category,
        tags,
      });

      onSuccess();

      setToast('Tip shared successfully!');
      setStatus('success');

      setFormData({
        title: '',
        content: '',
        category: 'composting',
        tags: '',
      });
    } catch (err: unknown) {
      setStatus('error');

      if (
        err &&
        typeof err === 'object' &&
        'response' in err &&
        err.response &&
        typeof err.response === 'object' &&
        'data' in err.response &&
        err.response.data &&
        typeof err.response.data === 'object' &&
        'message' in err.response.data
      ) {
        setToast(
          (err as { response: { data: { message: string } } })
            .response.data.message
        );
      } else {
        setToast('Something went wrong while sharing your tip.');
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClasses =
    'w-full rounded-xl border border-light-outline-variant bg-light-surface px-4 py-3 text-body-md text-light-on-surface outline-none transition-all placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20';

  const labelClasses =
    'mb-2 block text-label-lg font-semibold text-light-on-surface';

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-5 shadow-sm sm:p-8"
    >
      {/* Form heading */}
      <div className="mb-8 border-b border-light-outline-variant/60 pb-6">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-light-secondary-container px-3 py-1.5 text-label-sm font-semibold text-light-on-secondary-container">
          <span className="material-symbols-outlined text-base">
            edit_note
          </span>
          Community contribution
        </div>

        <h2 className="mb-2 font-headline text-headline-md text-light-on-surface">
          Share what you've learned.
        </h2>

        <p className="max-w-xl text-body-md text-light-on-surface-variant">
          Your experience could help someone make a more sustainable
          choice. Share a practical idea, lesson, or technique.
        </p>
      </div>

      {toast && (
        <div className="mb-6">
          <Toast
            message={toast}
            onClose={onClose}
            type={status}
          />
        </div>
      )}

      <div className="space-y-6">
        {/* Category */}
        <div>
          <label htmlFor="category" className={labelClasses}>
            Category
          </label>

          <div className="relative">
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`${inputClasses} appearance-none pr-11`}
            >
              <option value="soil">Soil Health</option>
              <option value="composting">Composting</option>
              <option value="pests">Pest Control</option>
              <option value="climate">Climate Action</option>
              <option value="water">Water Conservation</option>
            </select>

            <span className="material-symbols-outlined pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-light-on-surface-variant">
              expand_more
            </span>
          </div>
        </div>

        {/* Title */}
        <div>
          <label htmlFor="title" className={labelClasses}>
            Tip title <span className="text-light-primary">*</span>
          </label>

          <input
            id="title"
            name="title"
            type="text"
            required
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Simple composting methods for beginners"
            className={inputClasses}
            maxLength={150}
          />

          <p className="mt-2 text-label-sm text-light-on-surface-variant">
            Give your contribution a clear, descriptive title.
          </p>
        </div>

        {/* Content */}
        <div>
          <label htmlFor="content" className={labelClasses}>
            Your tip <span className="text-light-primary">*</span>
          </label>

          <textarea
            id="content"
            name="content"
            required
            value={formData.content}
            onChange={handleChange}
            rows={7}
            placeholder="What have you learned? Share the steps, insights, or practical advice that others can benefit from..."
            className={`${inputClasses} resize-y`}
            maxLength={2000}
          />

          <div className="mt-2 flex justify-between gap-3">
            <p className="text-label-sm text-light-on-surface-variant">
              Keep it practical and easy to understand.
            </p>

            <p className="shrink-0 text-label-sm tabular-nums text-light-on-surface-variant">
              {formData.content.length}/2000
            </p>
          </div>
        </div>

        {/* Tags */}
        <div>
          <label htmlFor="tags" className={labelClasses}>
            Tags
          </label>

          <input
            id="tags"
            name="tags"
            type="text"
            value={formData.tags}
            onChange={handleChange}
            placeholder="beginner, organic, urban gardening"
            className={inputClasses}
          />

          <p className="mt-2 text-label-sm text-light-on-surface-variant">
            Separate tags with commas to make your tip easier to discover.
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-light-outline-variant/60 pt-6 sm:flex-row sm:justify-end">
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            className="px-6! py-3!"
          >
            Cancel
          </Button>
        )}

        <Button
          type="submit"
          disabled={loading}
          className="px-7! py-3!"
        >
          <span className="inline-flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-lg">
              {loading ? 'progress_activity' : 'send'}
            </span>
            {loading ? 'Sharing...' : 'Share Tip'}
          </span>
        </Button>
      </div>
    </form>
  );
};

export default TipForm;
