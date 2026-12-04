
import React, { useState } from 'react';
import { actionService } from '../../services/actionService';
import Button from '../common/Button';
import Toast from '../common/Toast';

interface ActionFormProps {
  onSuccess: () => void;
  onCancel?: () => void;
}

const ActionForm: React.FC<ActionFormProps> = ({
  onSuccess,
  onCancel,
}) => {
  const [formData, setFormData] = useState({
    actionType: 'planting',
    title: '',
    description: '',
    imageUrl: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<
    'success' | 'error' | 'info' | 'warning'
  >('info');
  const [toast, setToast] = useState('');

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

  const onClose = () => {
    setToast('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setToast('');
    setLoading(true);

    try {
      await actionService.createAction(formData);

      onSuccess();

      setFormData({
        actionType: 'planting',
        title: '',
        description: '',
        imageUrl: '',
      });
    } catch (err: unknown) {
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
        setStatus('error');

        setToast(
          (err as { response: { data: { message: string } } })
            .response.data.message
        );
      } else {
        setStatus('error');
        setToast('Failed to log action. Please try again.');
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
      {/* Heading */}
      <div className="mb-8 border-b border-light-outline-variant/60 pb-6">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-light-secondary-container px-3 py-1.5 text-label-sm font-semibold text-light-on-secondary-container">
          <span className="material-symbols-outlined text-base">
            eco
          </span>
          Make an impact
        </div>

        <h2 className="font-headline text-headline-md text-light-on-surface">
          Log your green action.
        </h2>

        <p className="mt-2 max-w-xl text-body-md leading-relaxed text-light-on-surface-variant">
          Tell the community what you've done. Your contribution
          could inspire someone else to take their first step.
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
        {/* Action type */}
        <div>
          <label htmlFor="actionType" className={labelClasses}>
            Type of action
          </label>

          <div className="relative">
            <select
              id="actionType"
              name="actionType"
              value={formData.actionType}
              onChange={handleChange}
              className={`${inputClasses} appearance-none pr-11`}
            >
              <option value="planting">Planting</option>
              <option value="composting">Composting</option>
              <option value="recycling">Recycling</option>
              <option value="water_saving">Water Saving</option>
            </select>

            <span className="material-symbols-outlined pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-light-on-surface-variant">
              expand_more
            </span>
          </div>
        </div>

        {/* Title */}
        <div>
          <label htmlFor="title" className={labelClasses}>
            Action title <span className="text-light-primary">*</span>
          </label>

          <input
            id="title"
            name="title"
            type="text"
            required
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Planted 10 tomato seedlings"
            className={inputClasses}
          />

          <p className="mt-2 text-label-sm text-light-on-surface-variant">
            Give your action a short and descriptive title.
          </p>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className={labelClasses}>
            What did you do? <span className="text-light-primary">*</span>
          </label>

          <textarea
            id="description"
            name="description"
            maxLength={500}
            required
            value={formData.description}
            onChange={handleChange}
            rows={5}
            placeholder="Briefly describe what you did and how it contributes to a greener environment..."
            className={`${inputClasses} resize-y`}
          />

          <p className="mt-2 text-right text-label-sm tabular-nums text-light-on-surface-variant">
            {formData.description.length}/500 characters
          </p>
        </div>

        {/* Image URL */}
        <div>
          <label htmlFor="imageUrl" className={labelClasses}>
            Image URL <span className="font-normal text-light-on-surface-variant">(Optional)</span>
          </label>

          <div className="relative">
            <span className="material-symbols-outlined pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-light-on-surface-variant">
              image
            </span>

            <input
              id="imageUrl"
              name="imageUrl"
              type="url"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className={`${inputClasses} pl-12`}
            />
          </div>

          <p className="mt-2 text-label-sm text-light-on-surface-variant">
            Add an image link to give the community a better
            picture of your contribution.
          </p>
        </div>
      </div>

      {/* Form actions */}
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
              {loading ? 'progress_activity' : 'add_circle'}
            </span>
            {loading ? 'Logging Action...' : 'Log Action'}
          </span>
        </Button>
      </div>
    </form>
  );
};

export default ActionForm;
