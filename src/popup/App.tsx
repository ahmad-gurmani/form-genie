import { useEffect, useState } from 'react'
import { Send, Trash2, Settings, RotateCw } from 'lucide-react'
// Form detection handled via Chrome messaging API
import { getProfiles, getDefaultProfile } from '@services/storage.js'
import type { UserProfile } from '../types/profile.js'
import type { FormDetectionResult } from '../types/form.js'
import type { MessageResponse } from '../types/message.js'

export function Popup(): React.ReactElement {
  const [forms, setForms] = useState<FormDetectionResult | null>(null)
  const [profiles, setProfiles] = useState<UserProfile[]>([])
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData(): Promise<void> {
    try {
      // Get forms from content script
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
      if (tab?.id) {
        const response: MessageResponse<FormDetectionResult> = await chrome.tabs.sendMessage(tab.id, {
          type: 'DETECT_FORMS',
        })
        // Content script wraps handler results as { success, data, timestamp }
        setForms(response?.data ?? null)
      }

      // Get profiles
      const loadedProfiles = await getProfiles()
      setProfiles(loadedProfiles)

      // Get default profile
      const defaultProfile = await getDefaultProfile()
      if (defaultProfile) {
        setSelectedProfile(defaultProfile.id)
      } else if (loadedProfiles.length > 0) {
        setSelectedProfile(loadedProfiles[0].id)
      }

      // Check dark mode preference
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setDarkMode(isDark)
    } catch (error) {
      console.error('Error loading data:', error)
    }
  }

  async function handleFill(): Promise<void> {
    if (!selectedProfile || !forms) return

    setLoading(true)
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
      if (tab?.id) {
        await chrome.tabs.sendMessage(tab.id, {
          type: 'FILL_FORMS',
          payload: {
            profileId: selectedProfile,
            formIds: forms.forms.map((f) => f.id),
          },
        })
      }
      // Refresh form count
      setTimeout(() => loadData(), 1000)
    } catch (error) {
      console.error('Error filling forms:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleClear(): Promise<void> {
    if (!forms) return

    setLoading(true)
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
      if (tab?.id) {
        await chrome.tabs.sendMessage(tab.id, {
          type: 'CLEAR_FORMS',
          payload: {
            formIds: forms.forms.map((f) => f.id),
          },
        })
      }
      // Refresh form count
      setTimeout(() => loadData(), 1000)
    } catch (error) {
      console.error('Error clearing forms:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        padding: '20px',
        background: darkMode ? '#111827' : '#f9fafb',
        color: darkMode ? '#f9fafb' : '#1f2937',
        minHeight: '100vh',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <img
          src={chrome.runtime.getURL('icons/icon48.png')}
          alt="FormGenie"
          width={36}
          height={36}
          style={{ borderRadius: '8px' }}
        />
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>FormGenie</h1>
          <p style={{ fontSize: '12px', opacity: 0.7, margin: 0 }}>AI Fake Form Filler</p>
        </div>
      </div>

      {/* Stats */}
      {forms && (
        <div
          style={{
            background: darkMode ? '#1f2937' : 'white',
            border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
            borderRadius: '8px',
            padding: '12px',
            marginBottom: '16px',
            fontSize: '14px',
          }}
        >
          <div style={{ marginBottom: '8px' }}>
            <strong>Forms Detected:</strong> {forms.totalForms}
          </div>
          <div>
            <strong>Fields:</strong> {forms.totalFields}
          </div>
        </div>
      )}

      {/* Profile Selector */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px' }}>
          Select Profile
        </label>
        <select
          value={selectedProfile || ''}
          onChange={(e) => setSelectedProfile(e.target.value)}
          style={{
            width: '100%',
            padding: '8px',
            border: `1px solid ${darkMode ? '#374151' : '#d1d5db'}`,
            borderRadius: '4px',
            background: darkMode ? '#1f2937' : 'white',
            color: darkMode ? '#f9fafb' : '#1f2937',
            fontSize: '14px',
            cursor: 'pointer',
          }}
        >
          {profiles.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} - {p.type}
            </option>
          ))}
        </select>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button
          onClick={handleFill}
          disabled={!forms || forms.totalForms === 0 || loading || !selectedProfile}
          style={{
            flex: 1,
            padding: '10px',
            background: '#6366f1',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            opacity: !forms || forms.totalForms === 0 || loading ? 0.5 : 1,
          }}
        >
          <Send size={16} />
          {loading ? 'Filling...' : 'Fill Forms'}
        </button>

        <button
          onClick={handleClear}
          disabled={!forms || forms.totalForms === 0 || loading}
          style={{
            flex: 1,
            padding: '10px',
            background: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            opacity: !forms || forms.totalForms === 0 || loading ? 0.5 : 1,
          }}
        >
          <Trash2 size={16} />
          Clear
        </button>
      </div>

      {/* Refresh Button */}
      <button
        onClick={loadData}
        style={{
          width: '100%',
          padding: '8px',
          background: darkMode ? '#374151' : '#e5e7eb',
          color: darkMode ? '#f9fafb' : '#1f2937',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '13px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '16px',
        }}
      >
        <RotateCw size={14} />
        Refresh
      </button>

      {/* Settings Link */}
      <button
        onClick={() => chrome.runtime.openOptionsPage()}
        style={{
          width: '100%',
          padding: '8px',
          background: 'transparent',
          color: '#6366f1',
          border: `1px solid #6366f1`,
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '13px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
        }}
      >
        <Settings size={14} />
        Settings
      </button>

      {/* No Forms Message */}
      {forms && forms.totalForms === 0 && (
        <div
          style={{
            marginTop: '16px',
            padding: '12px',
            background: darkMode ? '#1f2937' : '#f0fdf4',
            color: darkMode ? '#a3e635' : '#15803d',
            borderRadius: '4px',
            fontSize: '13px',
            textAlign: 'center',
          }}
        >
          No forms detected on this page
        </div>
      )}
    </div>
  )
}
