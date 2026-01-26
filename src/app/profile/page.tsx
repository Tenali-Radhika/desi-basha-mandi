'use client';

import { useState, useEffect } from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { SUPPORTED_LANGUAGES, LanguageCode } from '@/lib/language';

interface UserProfile {
  id: string;
  phoneNumber: string;
  name: string | null;
  email: string | null;
  isVendor: boolean;
  language: string;
  profile?: {
    location?: string;
    state?: string;
    district?: string;
  };
  preferences?: {
    preferredLanguage: string;
    currency: string;
    notifications: boolean;
    voiceEnabled: boolean;
  };
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    state: '',
    district: '',
    preferredLanguage: 'en',
    currency: 'INR',
    notifications: true,
    voiceEnabled: true,
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      // In a real app, fetch from API
      // For now, we'll use localStorage or mock data
      const token = document.cookie
        .split('; ')
        .find((row) => row.startsWith('session_token='))
        ?.split('=')[1];

      if (!token) {
        window.location.href = '/login';
        return;
      }

      // Mock profile - replace with actual API call
      setProfile({
        id: '1',
        phoneNumber: '+911234567890',
        name: 'User Name',
        email: 'user@example.com',
        isVendor: false,
        language: 'en',
        profile: {
          location: 'Delhi',
          state: 'Delhi',
          district: 'Central Delhi',
        },
        preferences: {
          preferredLanguage: 'en',
          currency: 'INR',
          notifications: true,
          voiceEnabled: true,
        },
      });

      if (profile) {
        setFormData({
          name: profile.name || '',
          email: profile.email || '',
          location: profile.profile?.location || '',
          state: profile.profile?.state || '',
          district: profile.profile?.district || '',
          preferredLanguage: profile.preferences?.preferredLanguage || 'en',
          currency: profile.preferences?.currency || 'INR',
          notifications: profile.preferences?.notifications ?? true,
          voiceEnabled: profile.preferences?.voiceEnabled ?? true,
        });
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Save profile via API
      // await fetch('/api/profile/update', { ... });
      setIsEditing(false);
      loadProfile();
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading && !profile) {
    return (
      <Container className="py-12">
        <div className="text-center">Loading...</div>
      </Container>
    );
  }

  return (
    <Container className="py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Profile Settings</h1>

        <div className="bg-white p-6 rounded-lg shadow-lg border border-primary-200 space-y-6">
          {/* Personal Information */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Phone Number</label>
                <input
                  type="text"
                  value={profile?.phoneNumber || ''}
                  disabled
                  className="w-full px-4 py-2 border rounded-lg bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
            </div>
          </section>

          {/* Location */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Location</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">State</label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">District</label>
                <input
                  type="text"
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
            </div>
          </section>

          {/* Preferences */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Preferences</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Preferred Language</label>
                <select
                  value={formData.preferredLanguage}
                  onChange={(e) => setFormData({ ...formData, preferredLanguage: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name} ({lang.nativeName})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Currency</label>
                <select
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  disabled={!isEditing}
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                </select>
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.notifications}
                    onChange={(e) => setFormData({ ...formData, notifications: e.target.checked })}
                    disabled={!isEditing}
                    className="w-5 h-5"
                  />
                  <span>Enable Notifications</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.voiceEnabled}
                    onChange={(e) => setFormData({ ...formData, voiceEnabled: e.target.checked })}
                    disabled={!isEditing}
                    className="w-5 h-5"
                  />
                  <span>Enable Voice Input</span>
                </label>
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex gap-4 pt-4 border-t">
            {isEditing ? (
              <>
                <Button onClick={handleSave} isLoading={isLoading} className="flex-1">
                  Save Changes
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsEditing(false);
                    loadProfile();
                  }}
                >
                  Cancel
                </Button>
              </>
            ) : (
              <Button onClick={() => setIsEditing(true)} className="flex-1">
                Edit Profile
              </Button>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}
