import { apiClient } from './api-client';
import { cacheService } from './cache';

interface ThemePreference {
  theme: 'light' | 'dark';
  notifications: boolean;
  language: string;
}

class ThemeService {
  private readonly THEME_CACHE_KEY = 'user-theme-preferences';
  private readonly CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

  /**
   * Get user theme preferences from cache or API
   */
  async getUserPreferences(): Promise<ThemePreference> {
    // Try to get from cache first
    const cachedPrefs = cacheService.get<ThemePreference>(this.THEME_CACHE_KEY);
    if (cachedPrefs) {
      return cachedPrefs;
    }

    try {
      const response = await apiClient.get('/user/preferences');

      if (response.success && response.data) {
        const preferences = response.data.preferences as ThemePreference;

        // Cache the response
        cacheService.set(this.THEME_CACHE_KEY, preferences, this.CACHE_DURATION);
        return preferences;
      } else {
        // Return default preferences if API call fails
        const defaultPrefs: ThemePreference = {
          theme: 'light',
          notifications: true,
          language: 'en'
        };
        return defaultPrefs;
      }
    } catch (error) {
      console.error('Error fetching theme preferences:', error);
      // Return default preferences if API call fails
      const defaultPrefs: ThemePreference = {
        theme: 'light',
        notifications: true,
        language: 'en'
      };
      return defaultPrefs;
    }
  }

  /**
   * Update user theme preferences
   */
  async updateUserPreferences(preferences: Partial<ThemePreference>): Promise<ThemePreference> {
    try {
      const response = await apiClient.put('/user/preferences', {
        preferences
      });

      if (response.success && response.data) {
        const updatedPrefs = response.data.preferences as ThemePreference;

        // Update cache with new preferences
        cacheService.set(this.THEME_CACHE_KEY, updatedPrefs, this.CACHE_DURATION);
        return updatedPrefs;
      } else {
        throw new Error(response.message || 'Failed to update preferences');
      }
    } catch (error) {
      console.error('Error updating theme preferences:', error);
      throw error;
    }
  }

  /**
   * Update only the theme preference
   */
  async updateTheme(theme: 'light' | 'dark'): Promise<ThemePreference> {
    try {
      const currentPrefs = await this.getUserPreferences();
      return await this.updateUserPreferences({
        ...currentPrefs,
        theme
      });
    } catch (error) {
      console.error('Error updating theme:', error);
      throw error;
    }
  }

  /**
   * Clear theme preferences cache
   */
  clearCache(): void {
    cacheService.delete(this.THEME_CACHE_KEY);
  }
}

export const themeService = new ThemeService();
export type { ThemePreference };