/**
 * Events Manager
 * Handles event listeners for form interactions
 */

import { detectForms } from './detector'
import type { FormDetectionResult } from '../types/form.js'

type FormDetectionCallback = (result: FormDetectionResult) => void

const listeners: FormDetectionCallback[] = []
let watchers: number[] = []

/**
 * Subscribe to form detection events
 */
export function onFormDetection(callback: FormDetectionCallback): () => void {
  listeners.push(callback)

  // Return unsubscribe function
  return () => {
    const index = listeners.indexOf(callback)
    if (index > -1) listeners.splice(index, 1)
  }
}

/**
 * Start watching for forms
 */
export function startWatching(intervalMs: number = 2000): void {
  // Initial detection
  const result = detectForms()
  notifyListeners(result)

  // Watch for changes
  const watcher = window.setInterval(() => {
    const newResult = detectForms()
    notifyListeners(newResult)
  }, intervalMs) as unknown as number

  watchers.push(watcher)
}

/**
 * Stop watching for forms
 */
export function stopWatching(): void {
  for (const watcher of watchers) {
    clearInterval(watcher)
  }
  watchers = []
}

/**
 * Notify all listeners
 */
function notifyListeners(result: FormDetectionResult): void {
  for (const listener of listeners) {
    try {
      listener(result)
    } catch (error) {
      console.error('Error in form detection listener:', error)
    }
  }
}

/**
 * Listen for DOM changes
 */
export function observeDOMChanges(callback: () => void): MutationObserver {
  const observer = new MutationObserver(callback)

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['value', 'disabled', 'hidden'],
  })

  return observer
}

/**
 * Stop observing DOM changes
 */
export function stopObservingDOM(observer: MutationObserver): void {
  observer.disconnect()
}

/**
 * Listen for input events
 */
export function onInputChange(
  element: HTMLElement,
  callback: (event: Event) => void,
): () => void {
  const handler = (event: Event) => callback(event)

  element.addEventListener('input', handler)
  element.addEventListener('change', handler)

  // Return cleanup function
  return () => {
    element.removeEventListener('input', handler)
    element.removeEventListener('change', handler)
  }
}

/**
 * Listen for form submission
 */
export function onFormSubmit(form: HTMLFormElement, callback: (event: SubmitEvent) => void): () => void {
  const handler = (event: SubmitEvent) => callback(event)
  form.addEventListener('submit', handler)

  // Return cleanup function
  return () => {
    form.removeEventListener('submit', handler)
  }
}

/**
 * Clear all listeners and watchers
 */
export function clearAllListeners(): void {
  listeners.length = 0
  stopWatching()
}

/**
 * Get listener count
 */
export function getListenerCount(): number {
  return listeners.length
}
