import { useState } from 'react';
import { Modal, Button, Input, Alert, Avatar } from '../common';
import { DollarSign } from 'lucide-react';

const GuidanceRequestModal = ({
  isOpen,
  onClose,
  coach,
  onSubmit,
  loading = false,
}) => {
  const [price, setPrice] = useState(coach?.price || 500);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!price || price <= 0) {
      setError('Please enter a valid price');
      return;
    }

    try {
      await onSubmit(coach.email, price);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create guidance request');
    }
  };

  const fullName = `${coach?.firstName || ''} ${coach?.lastName || ''}`.trim();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Request Guidance"
      size="md"
    >
      <form onSubmit={handleSubmit}>
        {error && (
          <Alert variant="error" className="mb-4">
            {error}
          </Alert>
        )}

        <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <Avatar name={fullName} size="lg" />
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white">{fullName}</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">{coach?.department}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{coach?.university}</p>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Monthly Price (TL)
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              min="0"
              className="input pl-10"
              placeholder="Enter your offer"
            />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Coach's suggested price: {coach?.price?.toLocaleString() || 0} TL
          </p>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={loading}>
            Send Request
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default GuidanceRequestModal;
