import React from 'react';
import { ResourceItem } from '@/services/dashboard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ResourceDetailProps {
  resource: ResourceItem;
  onBack?: () => void;
}

const ResourceDetail: React.FC<ResourceDetailProps> = ({ resource, onBack }) => {
  return (
    <Card>
      {onBack && (
        <CardHeader>
          <button
            onClick={onBack}
            className="text-primary hover:underline text-sm"
          >
            ← Back to list
          </button>
        </CardHeader>
      )}
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold">{resource.title}</h2>
            {resource.description && (
              <p className="text-muted-foreground mt-2">{resource.description}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Status</h3>
              <p className={`inline-block px-2 py-1 text-xs rounded-full ${
                resource.status === 'active' ? 'bg-green-100 text-green-800' :
                resource.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                resource.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {resource.status.charAt(0).toUpperCase() + resource.status.slice(1)}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground">ID</h3>
              <p className="text-sm">{resource.id}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Created</h3>
              <p className="text-sm">{new Date(resource.createdAt).toLocaleString()}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Updated</h3>
              <p className="text-sm">{new Date(resource.updatedAt).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ResourceDetail;