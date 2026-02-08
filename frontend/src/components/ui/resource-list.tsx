import React from 'react';
import { ResourceItem } from '@/services/dashboard';
import { Card } from '@/components/ui/card';

interface ResourceListProps {
  resources: ResourceItem[];
  onEdit?: (resource: ResourceItem) => void;
  onDelete?: (resource: ResourceItem) => void;
  isLoading?: boolean;
  error?: string | null;
}

const ResourceList: React.FC<ResourceListProps> = ({
  resources,
  onEdit,
  onDelete,
  isLoading = false,
  error = null
}) => {
  if (isLoading) {
    return (
      <div className="flex flex-col space-y-3">
        {[...Array(3)].map((_, idx) => (
          <Card key={idx} className="p-4 animate-pulse">
            <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-muted rounded w-1/2"></div>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center text-red-500 bg-red-50 rounded-md">
        {error}
      </div>
    );
  }

  if (resources.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        <p>No resources found.</p>
        <p className="text-sm mt-1">Create your first resource to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {resources.map((resource) => (
        <Card key={resource.id} className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-lg">{resource.title}</h3>
              {resource.description && (
                <p className="text-sm text-muted-foreground mt-1">{resource.description}</p>
              )}
              <div className="flex items-center mt-2 space-x-2">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  resource.status === 'active' ? 'bg-green-100 text-green-800' :
                  resource.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  resource.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {resource.status.charAt(0).toUpperCase() + resource.status.slice(1)}
                </span>
                <span className="text-xs text-muted-foreground">
                  Updated: {new Date(resource.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="flex space-x-2">
              {onEdit && (
                <button
                  onClick={() => onEdit(resource)}
                  className="text-sm px-3 py-1 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
                >
                  Edit
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(resource)}
                  className="text-sm px-3 py-1 bg-destructive text-destructive-foreground rounded-md hover:bg-destructive/90"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default ResourceList;