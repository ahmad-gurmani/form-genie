/**
 * Analytics Service
 * Tracks extension usage and events
 */

import type { ExtensionSettings } from '../types/settings.js'

interface AnalyticsEvent {
  event: string
  category: string
  label?: string
  value?: number
  properties?: Record<string, unknown>
  timestamp: number
}

class Analytics {
  private events: AnalyticsEvent[] = []
  private enabled: boolean = false

  /**
   * Initialize analytics
   */
  async initialize(settings: ExtensionSettings): Promise<void> {
    this.enabled = settings.analyticsEnabled
  }

  /**
   * Track event
   */
  trackEvent(
    event: string,
    category: string,
    label?: string,
    value?: number,
    properties?: Record<string, unknown>,
  ): void {
    if (!this.enabled) return

    const analyticsEvent: AnalyticsEvent = {
      event,
      category,
      label,
      value,
      properties,
      timestamp: Date.now(),
    }

    this.events.push(analyticsEvent)

    // Send to background in batches
    if (this.events.length >= 10) {
      this.flush()
    }
  }

  /**
   * Track form fill
   */
  trackFormFill(
    formCount: number,
    fieldCount: number,
    filledCount: number,
    profileId: string,
  ): void {
    this.trackEvent('form_filled', 'engagement', 'form_completion', fieldCount, {
      formCount,
      fieldCount,
      filledCount,
      profileId,
    })
  }

  /**
   * Track form detection
   */
  trackFormDetection(formCount: number, fieldCount: number): void {
    this.trackEvent('form_detected', 'engagement', 'form_detection', formCount, {
      formCount,
      fieldCount,
    })
  }

  /**
   * Track profile usage
   */
  trackProfileUsage(profileId: string, profileType: string): void {
    this.trackEvent('profile_used', 'engagement', profileType, 1, {
      profileId,
    })
  }

  /**
   * Track setting change
   */
  trackSettingChange(setting: string, value: unknown): void {
    this.trackEvent('setting_changed', 'configuration', setting, undefined, {
      value,
    })
  }

  /**
   * Track extension opened
   */
  trackExtensionOpened(): void {
    this.trackEvent('extension_opened', 'engagement')
  }

  /**
   * Track error
   */
  trackError(error: string, context?: Record<string, unknown>): void {
    this.trackEvent('error', 'error', error, undefined, context)
  }

  /**
   * Flush events
   */
  async flush(): Promise<void> {
    if (this.events.length === 0) return

    // In a real implementation, send to analytics server
    // For now, just clear the buffer
    console.log('Analytics events:', this.events)
    this.events = []
  }

  /**
   * Get all events
   */
  getEvents(): AnalyticsEvent[] {
    return [...this.events]
  }

  /**
   * Clear events
   */
  clearEvents(): void {
    this.events = []
  }

  /**
   * Enable/disable analytics
   */
  setEnabled(enabled: boolean): void {
    this.enabled = enabled
  }

  /**
   * Check if analytics is enabled
   */
  isEnabled(): boolean {
    return this.enabled
  }
}

// Export singleton instance
export const analytics = new Analytics()
