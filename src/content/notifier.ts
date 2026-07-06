/**
 * Notifier
 * Shows notifications to the user
 */

interface NotificationOptions {
  message: string
  type: 'success' | 'error' | 'info' | 'warning'
  duration?: number
  position?: 'top' | 'bottom' | 'center'
}

let notificationContainer: HTMLDivElement | null = null

/**
 * Initialize notification system
 */
export function initializeNotifier(): void {
  if (notificationContainer) return

  notificationContainer = document.createElement('div')
  notificationContainer.id = 'fg-notifications'
  notificationContainer.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 999999;
    pointer-events: none;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  `

  document.body.appendChild(notificationContainer)
}

/**
 * Show notification
 */
export function showNotification(options: NotificationOptions): void {
  initializeNotifier()

  if (!notificationContainer) return

  const {
    message,
    type = 'info',
    duration = 3000,
  } = options

  const notification = document.createElement('div')
  notification.style.cssText = `
    margin-bottom: 10px;
    padding: 12px 16px;
    border-radius: 4px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    pointer-events: auto;
    animation: fadeIn 0.3s ease-in-out;
    font-size: 14px;
    line-height: 1.5;
    max-width: 400px;
  `

  // Set colors based on type
  const colors = {
    success: { bg: '#10b981', text: 'white' },
    error: { bg: '#ef4444', text: 'white' },
    info: { bg: '#3b82f6', text: 'white' },
    warning: { bg: '#f59e0b', text: 'white' },
  }

  const { bg, text } = colors[type]
  notification.style.backgroundColor = bg
  notification.style.color = text

  notification.textContent = message

  notificationContainer.appendChild(notification)

  // Auto-remove after duration
  if (duration > 0) {
    setTimeout(() => {
      notification.style.animation = 'fadeOut 0.3s ease-out'
      setTimeout(() => {
        notification.remove()
      }, 300)
    }, duration)
  }
}

/**
 * Show success notification
 */
export function showSuccess(message: string, duration?: number): void {
  showNotification({ message, type: 'success', duration })
}

/**
 * Show error notification
 */
export function showError(message: string, duration?: number): void {
  showNotification({ message, type: 'error', duration })
}

/**
 * Show info notification
 */
export function showInfo(message: string, duration?: number): void {
  showNotification({ message, type: 'info', duration })
}

/**
 * Show warning notification
 */
export function showWarning(message: string, duration?: number): void {
  showNotification({ message, type: 'warning', duration })
}

/**
 * Clear all notifications
 */
export function clearNotifications(): void {
  if (notificationContainer) {
    notificationContainer.innerHTML = ''
  }
}

/**
 * Inject notification styles
 */
export function injectNotificationStyles(): void {
  if (document.getElementById('fg-notification-styles')) return

  const style = document.createElement('style')
  style.id = 'fg-notification-styles'
  style.textContent = `
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeOut {
      from {
        opacity: 1;
        transform: translateY(0);
      }
      to {
        opacity: 0;
        transform: translateY(-10px);
      }
    }
  `

  document.head.appendChild(style)
}
