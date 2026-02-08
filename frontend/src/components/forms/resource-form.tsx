import React, { useState } from 'react';
import { ResourceItem } from '@/services/dashboard';
import { validateResource, ValidationError as ValidationErr } from '@/lib/validation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface ResourceFormProps {
  resource?: ResourceItem;
  onSubmit: (resource: Partial<ResourceItem>) => void;
  onCancel: () => void;
  submitText?: string;
}

const ResourceForm: React.FC<ResourceFormProps> = ({
  resource,
  onSubmit,
  onCancel,
  submitText = resource ? 'Update' : 'Create'
}) => {
  const [formData, setFormData] = useState<Partial<ResourceItem>>({
    title: resource?.title || '',
    description: resource?.description || '',
    status: resource?.status || 'active'
  });
  const [errors, setErrors] = useState<ValidationErr[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field when user starts typing
    setErrors(prev => prev.filter(err => err.field !== name));
  };

  const validate = (): boolean => {
    const result = validateResource(formData);
    setErrors(result.errors);
    return result.isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFieldError = (fieldName: string) => {
    return errors.find(err => err.field === fieldName)?.message;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter title"
          className={getFieldError('title') ? 'border-red-500' : ''}
        />
        {getFieldError('title') && (
          <p className="mt-1 text-sm text-red-500">{getFieldError('title')}</p>
        )}
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Input
          id="description"
          name="description"
          value={formData.description || ''}
          onChange={handleChange}
          placeholder="Enter description"
        />
      </div>

      <div>
        <Label htmlFor="status">Status</Label>
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          className={`flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${getFieldError('status') ? 'border-red-500' : ''}`}
        >
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="archived">Archived</option>
        </select>
        {getFieldError('status') && (
          <p className="mt-1 text-sm text-red-500">{getFieldError('status')}</p>
        )}
      </div>

      <div className="flex space-x-2 pt-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitText}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
      </div>

      {errors.length > 0 && errors.every(err => err.field === 'general') && (
        <div className="p-3 text-sm text-red-600 bg-red-50 dark:bg-red-950 dark:text-red-300 rounded-md">
          {errors.map(err => err.message).join(', ')}
        </div>
      )}
    </form>
  );
};

export default ResourceForm;