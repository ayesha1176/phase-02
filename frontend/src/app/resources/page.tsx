'use client';

import React, { useState, useEffect } from 'react';
import { dashboardService, ResourceItem } from '@/services/dashboard';
import ResourceList from '@/components/ui/resource-list';
import ResourceForm from '@/components/forms/resource-form';
import ResourceDetail from '@/components/ui/resource-detail';
import { Button } from '@/components/ui/button';

export default function ResourcesPage() {
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [view, setView] = useState<'list' | 'form' | 'detail'>('list');
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    try {
      setIsLoading(true);
      const paginatedResult = await dashboardService.getResources(1, 50); // Get first 50 resources
      setResources(paginatedResult.items || []);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load resources');
      console.error('Error loading resources:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedResource(null);
    setIsEditing(false);
    setView('form');
  };

  const handleEdit = (resource: ResourceItem) => {
    setSelectedResource(resource);
    setIsEditing(true);
    setView('form');
  };

  const handleViewDetail = (resource: ResourceItem) => {
    setSelectedResource(resource);
    setView('detail');
  };

  const handleDelete = async (resource: ResourceItem) => {
    if (window.confirm(`Are you sure you want to delete "${resource.title}"?`)) {
      try {
        await dashboardService.deleteResource(resource.id);
        setResources(resources.filter(r => r.id !== resource.id));
      } catch (err: any) {
        setError(err.message || 'Failed to delete resource');
      }
    }
  };

  const handleSubmit = async (formData: Partial<ResourceItem>) => {
    try {
      if (isEditing && selectedResource) {
        // Update existing resource
        const updatedResource = await dashboardService.updateResource(selectedResource.id, formData);
        setResources(resources.map(r => r.id === selectedResource.id ? updatedResource : r));
      } else {
        // Create new resource
        const newResource = await dashboardService.createResource({
          ...formData,
          status: formData.status || 'active',
          title: formData.title || '',
        } as Partial<ResourceItem>);
        setResources([newResource, ...resources]);
      }
      setView('list');
      setSelectedResource(null);
    } catch (err: any) {
      setError(err.message || 'Failed to save resource');
    }
  };

  const handleCancel = () => {
    setView('list');
    setSelectedResource(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Resources</h1>
        <Button onClick={handleCreate}>Create Resource</Button>
      </div>

      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 dark:bg-red-950 dark:text-red-300 rounded-md">
          {error}
        </div>
      )}

      {view === 'list' && (
        <ResourceList
          resources={resources}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isLoading={isLoading}
          error={error}
        />
      )}

      {view === 'form' && (
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold mb-4">
            {isEditing ? 'Edit Resource' : 'Create New Resource'}
          </h2>
          <ResourceForm
            resource={selectedResource || undefined}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            submitText={isEditing ? 'Update' : 'Create'}
          />
        </div>
      )}

      {view === 'detail' && selectedResource && (
        <ResourceDetail
          resource={selectedResource}
          onBack={() => setView('list')}
        />
      )}
    </div>
  );
}