import { apiClient } from './api-client';
import { cacheService } from './cache';

interface DashboardData {
  userProfile: {
    id: string;
    name: string;
    email: string;
    preferences: Record<string, any>;
  };
  dashboardData: Record<string, any>;
}

interface ResourceItem {
  id: string;
  title: string;
  description?: string;
  status: 'active' | 'pending' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
}

interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalCount: number;
  };
}

class DashboardService {
  private CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  /**
   * Get user dashboard data
   */
  async getUserDashboard(includeStats = true): Promise<DashboardData> {
    const cacheKey = cacheService.createKey('/dashboard', { includeStats });

    // Try to get from cache first
    const cachedData = cacheService.get<DashboardData>(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    try {
      const response = await apiClient.get('/dashboard', {
        params: { includeStats }
      });

      if (response.success && response.data) {
        // Cache the response for 5 minutes
        cacheService.set(cacheKey, response.data, this.CACHE_DURATION);
        return response.data;
      } else {
        throw new Error(response.message || 'Failed to fetch dashboard data');
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      throw error;
    }
  }

  /**
   * Get paginated list of resources
   */
  async getResources(
    page: number = 1,
    limit: number = 10,
    sort?: string,
    filter?: string
  ): Promise<PaginatedResponse<ResourceItem>> {
    const params: Record<string, any> = {
      page,
      limit,
    };

    if (sort) params.sort = sort;
    if (filter) params.filter = filter;

    const cacheKey = cacheService.createKey('/resources', params);

    // Try to get from cache first
    const cachedData = cacheService.get<PaginatedResponse<ResourceItem>>(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    try {
      const response = await apiClient.get('/resources', { params });

      if (response.success && response.data) {
        // Cache the response for 5 minutes
        cacheService.set(cacheKey, response.data, this.CACHE_DURATION);
        return response.data;
      } else {
        throw new Error(response.message || 'Failed to fetch resources');
      }
    } catch (error) {
      console.error('Error fetching resources:', error);
      throw error;
    }
  }

  /**
   * Get a specific resource by ID
   */
  async getResource(id: string): Promise<ResourceItem> {
    const cacheKey = cacheService.createKey(`/resources/${id}`);

    // Try to get from cache first
    const cachedData = cacheService.get<ResourceItem>(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    try {
      const response = await apiClient.get(`/resources/${id}`);

      if (response.success && response.data) {
        // Cache the response for 5 minutes
        cacheService.set(cacheKey, response.data, this.CACHE_DURATION);
        return response.data;
      } else {
        throw new Error(response.message || `Failed to fetch resource with ID: ${id}`);
      }
    } catch (error) {
      console.error(`Error fetching resource with ID ${id}:`, error);
      throw error;
    }
  }

  /**
   * Create a new resource
   */
  async createResource(resourceData: Partial<ResourceItem>): Promise<ResourceItem> {
    try {
      // Optimistic update: add the new resource to cache before sending the request
      const newResourceId = `temp-${Date.now()}`; // Temporary ID
      const optimisticResource: ResourceItem = {
        id: newResourceId,
        title: resourceData.title || 'New Resource',
        status: resourceData.status || 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ...(resourceData.description && { description: resourceData.description })
      } as ResourceItem;

      // Add to cached list if available
      const resourcesCacheKey = cacheService.createKey('/resources');
      const cachedResources = cacheService.get<PaginatedResponse<ResourceItem>>(resourcesCacheKey);
      if (cachedResources) {
        cacheService.set(resourcesCacheKey, {
          ...cachedResources,
          items: [optimisticResource, ...cachedResources.items]
        });
      }

      const response = await apiClient.post('/resources', resourceData);

      if (response.success && response.data) {
        // Update with actual response data
        const actualResource = response.data;

        // Update in cached list
        if (cachedResources) {
          cacheService.set(resourcesCacheKey, {
            ...cachedResources,
            items: cachedResources.items.map(item =>
              item.id === newResourceId ? actualResource : item
            )
          });
        }

        // Add to specific cache
        const resourceCacheKey = cacheService.createKey(`/resources/${actualResource.id}`);
        cacheService.set(resourceCacheKey, actualResource);

        return actualResource;
      } else {
        // Revert optimistic update on failure
        if (cachedResources) {
          cacheService.set(resourcesCacheKey, {
            ...cachedResources,
            items: cachedResources.items.filter(item => item.id !== newResourceId)
          });
        }
        throw new Error(response.message || 'Failed to create resource');
      }
    } catch (error) {
      console.error('Error creating resource:', error);
      throw error;
    }
  }

  /**
   * Update a specific resource
   */
  async updateResource(id: string, resourceData: Partial<ResourceItem>): Promise<ResourceItem> {
    try {
      // Get the current resource to revert if needed
      let currentResource: ResourceItem | undefined;
      const resourceCacheKey = cacheService.createKey(`/resources/${id}`);
      const cachedResource = cacheService.get<ResourceItem>(resourceCacheKey);
      if (cachedResource) {
        currentResource = { ...cachedResource };
      }

      // Optimistic update: update the resource in cache before sending the request
      const updatedResource: ResourceItem = {
        ...cachedResource!,
        ...resourceData,
        updatedAt: new Date().toISOString()
      } as ResourceItem;

      // Update in cached list
      const resourcesCacheKey = cacheService.createKey('/resources');
      const cachedResources = cacheService.get<PaginatedResponse<ResourceItem>>(resourcesCacheKey);
      if (cachedResources) {
        cacheService.set(resourcesCacheKey, {
          ...cachedResources,
          items: cachedResources.items.map(item =>
            item.id === id ? updatedResource : item
          )
        });
      }

      // Update specific resource cache
      cacheService.set(resourceCacheKey, updatedResource);

      const response = await apiClient.put(`/resources/${id}`, resourceData);

      if (response.success && response.data) {
        // Use actual response data
        const actualResource = response.data;

        // Update in cached list
        if (cachedResources) {
          cacheService.set(resourcesCacheKey, {
            ...cachedResources,
            items: cachedResources.items.map(item =>
              item.id === id ? actualResource : item
            )
          });
        }

        // Update specific resource cache
        cacheService.set(resourceCacheKey, actualResource);

        return actualResource;
      } else {
        // Revert optimistic update on failure
        if (currentResource) {
          if (cachedResources) {
            cacheService.set(resourcesCacheKey, {
              ...cachedResources,
              items: cachedResources.items.map(item =>
                item.id === id ? currentResource! : item
              )
            });
          }
          cacheService.set(resourceCacheKey, currentResource);
        }
        throw new Error(response.message || `Failed to update resource with ID: ${id}`);
      }
    } catch (error) {
      console.error(`Error updating resource with ID ${id}:`, error);
      throw error;
    }
  }

  /**
   * Delete a specific resource
   */
  async deleteResource(id: string): Promise<boolean> {
    try {
      // Optimistic update: remove the resource from cache before sending the request
      let removedResource: ResourceItem | undefined;
      const resourceCacheKey = cacheService.createKey(`/resources/${id}`);
      const cachedResource = cacheService.get<ResourceItem>(resourceCacheKey);
      if (cachedResource) {
        removedResource = { ...cachedResource };
      }

      // Remove from cached list
      const resourcesCacheKey = cacheService.createKey('/resources');
      const cachedResources = cacheService.get<PaginatedResponse<ResourceItem>>(resourcesCacheKey);
      if (cachedResources) {
        cacheService.set(resourcesCacheKey, {
          ...cachedResources,
          items: cachedResources.items.filter(item => item.id !== id)
        });
      }

      // Remove specific resource cache
      cacheService.delete(resourceCacheKey);

      const response = await apiClient.delete(`/resources/${id}`);

      if (response.success) {
        return true;
      } else {
        // Revert optimistic update on failure
        if (removedResource) {
          if (cachedResources) {
            cacheService.set(resourcesCacheKey, {
              ...cachedResources,
              items: [...cachedResources.items, removedResource]
            });
          }
          cacheService.set(resourceCacheKey, removedResource);
        }
        throw new Error(response.message || `Failed to delete resource with ID: ${id}`);
      }
    } catch (error) {
      console.error(`Error deleting resource with ID ${id}:`, error);
      throw error;
    }
  }

  /**
   * Invalidate resource-related cache entries
   */
  private invalidateResourceCache(resourceId?: string) {
    if (resourceId) {
      // Invalidate specific resource cache
      cacheService.delete(`/resources/${resourceId}`);
    }

    // Invalidate resources list cache
    cacheService.keys().forEach(key => {
      if (key.startsWith('/resources') && !key.includes(resourceId || '')) {
        cacheService.delete(key);
      }
    });
  }

  /**
   * Refresh dashboard data
   */
  async refreshDashboardData(): Promise<void> {
    // Clear dashboard-related cache
    cacheService.delete('/dashboard');

    // Preload fresh data
    try {
      await this.getUserDashboard();
    } catch (error) {
      console.error('Error refreshing dashboard data:', error);
    }
  }
}

export const dashboardService = new DashboardService();
export type { DashboardData, ResourceItem, PaginatedResponse };