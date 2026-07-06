/**
 * Chrome API Service
 * Wrapper around Chrome API for cleaner interface
 */

/**
 * Get current active tab
 */
export async function getCurrentTab(): Promise<chrome.tabs.Tab | undefined> {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true })
  return tabs[0]
}

/**
 * Get current tab URL
 */
export async function getCurrentTabUrl(): Promise<string | undefined> {
  const tab = await getCurrentTab()
  return tab?.url
}

/**
 * Get current tab ID
 */
export async function getCurrentTabId(): Promise<number | undefined> {
  const tab = await getCurrentTab()
  return tab?.id
}

/**
 * Send message to content script
 */
export async function sendMessage<T>(
  tabId: number,
  message: Record<string, unknown>,
): Promise<T | undefined> {
  try {
    return await chrome.tabs.sendMessage(tabId, message)
  } catch (error) {
    console.error('Error sending message to tab:', error)
    return undefined
  }
}

/**
 * Execute script in tab
 */
export async function executeScript(
  tabId: number,
  files: string[],
): Promise<chrome.scripting.InjectionResult[] | undefined> {
  try {
    return await chrome.scripting.executeScript({
      target: { tabId },
      files,
    })
  } catch (error) {
    console.error('Error executing script:', error)
    return undefined
  }
}

/**
 * Open URL in new tab
 */
export async function openNewTab(url: string, active: boolean = true): Promise<chrome.tabs.Tab | undefined> {
  return chrome.tabs.create({ url, active })
}

/**
 * Open options page
 */
export async function openOptionsPage(): Promise<void> {
  chrome.runtime.openOptionsPage()
}

/**
 * Get extension manifest
 */
export function getManifest(): chrome.runtime.Manifest {
  return chrome.runtime.getManifest()
}

/**
 * Get extension ID
 */
export function getExtensionId(): string {
  return chrome.runtime.id
}

/**
 * Check if content script can run on URL
 */
export function canRunOnUrl(url: string): boolean {
  return !['chrome://', 'chrome-extension://', 'about:', 'data:'].some((prefix) => url.startsWith(prefix))
}

/**
 * Create context menu item
 */
export function createContextMenu(
  id: string,
  title: string,
  contexts: NonNullable<chrome.contextMenus.CreateProperties['contexts']> = ['all'],
  parentId?: string,
): void {
  chrome.contextMenus.create({
    id,
    title,
    contexts,
    parentId,
  })
}

/**
 * Remove context menu item
 */
export function removeContextMenu(id: string): void {
  chrome.contextMenus.remove(id)
}

/**
 * Register command shortcut
 */
export function onCommand(callback: (command: string) => void): void {
  chrome.commands.onCommand.addListener(callback)
}

/**
 * Get all available commands
 */
export async function getCommands(): Promise<chrome.commands.Command[]> {
  return chrome.commands.getAll()
}

/**
 * Reload extension
 */
export function reloadExtension(): void {
  chrome.runtime.reload()
}

/**
 * Get extension URL
 */
export function getExtensionUrl(path: string): string {
  return chrome.runtime.getURL(path)
}

/**
 * Create notification
 */
export function notify(
  title: string,
  options?: Partial<chrome.notifications.NotificationCreateOptions>,
): void {
  const notificationOptions: chrome.notifications.NotificationCreateOptions = {
    type: 'basic',
    title,
    message: '',
    iconUrl: chrome.runtime.getURL('icons/icon128.png'),
    ...options,
  }

  const notificationId = `fg-${Date.now()}`
  chrome.notifications.create(notificationId, notificationOptions)
}

/**
 * Update extension badge
 */
export function setBadgeText(text: string, tabId?: number): void {
  chrome.action.setBadgeText({
    text,
    tabId,
  })
}

/**
 * Update extension badge background color
 */
export function setBadgeBackgroundColor(color: string, tabId?: number): void {
  chrome.action.setBadgeBackgroundColor({
    color,
    tabId,
  })
}

/**
 * Set extension icon
 */
export function setIcon(path: string | Record<string, string>, tabId?: number): void {
  chrome.action.setIcon({
    path,
    tabId,
  })
}
