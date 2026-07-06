/**
 * Messaging Service
 * Central message bus for communication between extension components
 */

import type { Message, MessageResponse } from '../types/message.js'

// Message handlers registry
const handlers = new Map<string, (message: Message) => Promise<unknown>>()

/**
 * Register message handler
 */
export function on<T extends Message>(
  type: T['type'],
  handler: (message: T) => Promise<unknown>,
): void {
  handlers.set(type, handler as (message: Message) => Promise<unknown>)
}

/**
 * Unregister message handler
 */
export function off(type: string): void {
  handlers.delete(type)
}

/**
 * Send message from popup/options to background
 */
export async function send<T extends Message, R = unknown>(message: T): Promise<MessageResponse<R>> {
  return new Promise((resolve, reject) => {
    try {
      chrome.runtime.sendMessage(message, (response: MessageResponse<R>) => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError)
        } else {
          resolve(response || { success: true })
        }
      })
    } catch (error) {
      reject(error)
    }
  })
}

/**
 * Send message to content script
 */
export async function sendToContent<T extends Message, R = unknown>(
  tabId: number,
  message: T,
): Promise<MessageResponse<R>> {
  return new Promise((resolve, reject) => {
    try {
      chrome.tabs.sendMessage(tabId, message, (response: MessageResponse<R>) => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError)
        } else {
          resolve(response || { success: true })
        }
      })
    } catch (error) {
      reject(error)
    }
  })
}

/**
 * Broadcast message to all tabs
 */
export async function broadcast<T extends Message>(message: T): Promise<void> {
  const tabs = await chrome.tabs.query({})
  
  for (const tab of tabs) {
    if (tab.id) {
      try {
        await sendToContent(tab.id, message)
      } catch {
        // Silently fail for tabs that don't have content script
      }
    }
  }
}

/**
 * Initialize message listener (should be called in background.ts)
 */
export function initializeListener(): void {
  chrome.runtime.onMessage.addListener((message: Message, _sender, sendResponse) => {
    const handler = handlers.get(message.type)
    
    if (!handler) {
      sendResponse({
        success: false,
        error: `No handler registered for message type: ${message.type}`,
      })
      return
    }

    // Handle async message
    handler(message)
      .then((data) => {
        sendResponse({
          success: true,
          data,
          timestamp: Date.now(),
        })
      })
      .catch((error) => {
        sendResponse({
          success: false,
          error: error instanceof Error ? error.message : String(error),
          timestamp: Date.now(),
        })
      })

    // Return true to indicate we'll send response asynchronously
    return true
  })
}

/**
 * Get registered handlers (for debugging)
 */
export function getHandlers(): string[] {
  return Array.from(handlers.keys())
}

/**
 * Clear all handlers
 */
export function clearHandlers(): void {
  handlers.clear()
}

/**
 * Send message with retry logic
 */
export async function sendWithRetry<T extends Message, R = unknown>(
  message: T,
  maxRetries: number = 3,
  delayMs: number = 100,
): Promise<MessageResponse<R>> {
  let lastError: Error | null = null

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await send<T, R>(message)
    } catch (error) {
      lastError = error as Error
      if (i < maxRetries - 1) {
        await new Promise((resolve) => setTimeout(resolve, delayMs))
      }
    }
  }

  throw lastError || new Error('Max retries exceeded')
}

/**
 * Message types for type safety
 */
export const MESSAGE_TYPES = {
  DETECT_FORMS: 'DETECT_FORMS',
  FILL_FORMS: 'FILL_FORMS',
  CLEAR_FORMS: 'CLEAR_FORMS',
  GET_PROFILES: 'GET_PROFILES',
  CREATE_PROFILE: 'CREATE_PROFILE',
  UPDATE_PROFILE: 'UPDATE_PROFILE',
  DELETE_PROFILE: 'DELETE_PROFILE',
  GET_SETTINGS: 'GET_SETTINGS',
  UPDATE_SETTINGS: 'UPDATE_SETTINGS',
} as const
