import { useEffect, useState } from 'react'
import { Plus, Trash2, Save, X } from 'lucide-react'
import { getProfiles, createProfile, deleteProfile, setDefaultProfile } from '@services/storage.js'
import type { UserProfile, CreateProfileRequest, ProfileType } from '../types/profile.js'
import { generateId } from '@utils/dom.js'

export function SettingsPage(): React.ReactElement {
  const [profiles, setProfiles] = useState<UserProfile[]>([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [formData, setFormData] = useState<Partial<CreateProfileRequest>>({})
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    loadProfiles()
    // Check dark mode preference
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    setDarkMode(isDark)
  }, [])

  async function loadProfiles(): Promise<void> {
    const loaded = await getProfiles()
    setProfiles(loaded)
  }

  async function handleCreate(): Promise<void> {
    if (!formData.name || !formData.type) return

    const newProfile: UserProfile = {
      id: generateId('profile'),
      name: formData.name,
      type: formData.type,
      description: formData.description || '',
      settings: formData.settings || {},
      enabled: true,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDefault: profiles.length === 0,
    }

    await createProfile(newProfile)
    setFormData({})
    setShowCreateForm(false)
    await loadProfiles()
  }

  async function handleDelete(id: string): Promise<void> {
    if (confirm('Are you sure you want to delete this profile?')) {
      await deleteProfile(id)
      await loadProfiles()
    }
  }

  async function handleSetDefault(id: string): Promise<void> {
    await setDefaultProfile(id)
    await loadProfiles()
  }

  return (
    <div
      style={{
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '40px 20px',
        background: darkMode ? '#111827' : '#f9fafb',
        color: darkMode ? '#f9fafb' : '#1f2937',
        minHeight: '100vh',
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>FormGenie Settings</h1>
        <p style={{ opacity: 0.7 }}>Manage your profiles and preferences</p>
      </div>

      {/* Profiles Section */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>Profiles</h2>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            style={{
              padding: '10px 16px',
              background: '#6366f1',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Plus size={18} />
            New Profile
          </button>
        </div>

        {/* Create Form */}
        {showCreateForm && (
          <div
            style={{
              background: darkMode ? '#1f2937' : 'white',
              border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
              borderRadius: '8px',
              padding: '20px',
              marginBottom: '20px',
            }}
          >
            <h3 style={{ marginBottom: '16px', fontWeight: 'bold' }}>Create New Profile</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '6px' }}>
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: `1px solid ${darkMode ? '#374151' : '#d1d5db'}`,
                    borderRadius: '4px',
                    background: darkMode ? '#111827' : 'white',
                    color: darkMode ? '#f9fafb' : '#1f2937',
                  }}
                  placeholder="e.g., John Doe"
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '6px' }}>
                  Type
                </label>
                <select
                  value={formData.type || ''}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as ProfileType })}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: `1px solid ${darkMode ? '#374151' : '#d1d5db'}`,
                    borderRadius: '4px',
                    background: darkMode ? '#111827' : 'white',
                    color: darkMode ? '#f9fafb' : '#1f2937',
                  }}
                >
                  <option value="">Select Type</option>
                  <option value="personal">Personal</option>
                  <option value="business">Business</option>
                  <option value="ecommerce">Ecommerce</option>
                  <option value="developer">Developer</option>
                  <option value="student">Student</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={handleCreate}
                disabled={!formData.name || !formData.type}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  opacity: !formData.name || !formData.type ? 0.5 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                <Save size={16} />
                Create
              </button>
              <button
                onClick={() => {
                  setShowCreateForm(false)
                  setFormData({})
                }}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: darkMode ? '#374151' : '#e5e7eb',
                  color: darkMode ? '#f9fafb' : '#1f2937',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                <X size={16} />
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Profiles List */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
          {profiles.map((profile) => (
            <div
              key={profile.id}
              style={{
                background: darkMode ? '#1f2937' : 'white',
                border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
                borderRadius: '8px',
                padding: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <h3 style={{ fontWeight: 'bold', marginBottom: '4px' }}>{profile.name}</h3>
                <p style={{ fontSize: '13px', opacity: 0.7 }}>{profile.description || profile.type}</p>
                {profile.isDefault && (
                  <span
                    style={{
                      display: 'inline-block',
                      marginTop: '8px',
                      padding: '2px 8px',
                      background: '#6366f1',
                      color: 'white',
                      fontSize: '11px',
                      borderRadius: '2px',
                    }}
                  >
                    DEFAULT
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {!profile.isDefault && (
                  <button
                    onClick={() => handleSetDefault(profile.id)}
                    style={{
                      padding: '8px 12px',
                      background: '#3b82f6',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px',
                    }}
                  >
                    Set Default
                  </button>
                )}
                <button
                  onClick={() => handleDelete(profile.id)}
                  disabled={profile.isDefault}
                  style={{
                    padding: '8px 12px',
                    background: '#ef4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    opacity: profile.isDefault ? 0.5 : 1,
                  }}
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info Box */}
      <div
        style={{
          background: darkMode ? '#1f2937' : '#iff',
          border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
          borderRadius: '8px',
          padding: '16px',
        }}
      >
        <h3 style={{ fontWeight: 'bold', marginBottom: '8px' }}>About FormGenie</h3>
        <p style={{ fontSize: '14px', lineHeight: '1.6', opacity: 0.8 }}>
          FormGenie is a Chrome extension that automatically fills HTML forms with realistic fake data. Perfect for
          testing, demos, and development.
        </p>
      </div>
    </div>
  )
}
