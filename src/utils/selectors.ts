/**
 * Selectors
 * CSS selector utilities and common selectors
 */

/**
 * Common CSS selectors for form fields
 */
export const COMMON_SELECTORS = {
  // Form elements
  FORM: 'form',
  INPUT: 'input',
  SELECT: 'select',
  TEXTAREA: 'textarea',
  LABEL: 'label',
  BUTTON: 'button',

  // Input types
  TEXT_INPUT: 'input[type="text"]',
  EMAIL_INPUT: 'input[type="email"]',
  PASSWORD_INPUT: 'input[type="password"]',
  NUMBER_INPUT: 'input[type="number"]',
  DATE_INPUT: 'input[type="date"]',
  URL_INPUT: 'input[type="url"]',
  TEL_INPUT: 'input[type="tel"]',
  SEARCH_INPUT: 'input[type="search"]',
  CHECKBOX: 'input[type="checkbox"]',
  RADIO: 'input[type="radio"]',
  FILE_INPUT: 'input[type="file"]',

  // Filled inputs (excluding file, submit, button, reset)
  FILLABLE_INPUT: 'input:not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="hidden"]):not([type="file"])',

  // Common field IDs/names patterns
  FIRSTNAME: '[id*="first"], [name*="first"], [placeholder*="first"]',
  LASTNAME: '[id*="last"], [name*="last"], [placeholder*="last"]',
  EMAIL: '[id*="email"], [name*="email"], [type="email"]',
  PASSWORD: '[id*="password"], [name*="password"], [type="password"]',
  PHONE: '[id*="phone"], [id*="tel"], [name*="phone"], [name*="tel"]',
  ADDRESS: '[id*="address"], [id*="street"], [name*="address"], [name*="street"]',
  CITY: '[id*="city"], [name*="city"]',
  STATE: '[id*="state"], [id*="province"], [name*="state"], [name*="province"]',
  ZIP: '[id*="zip"], [id*="postal"], [name*="zip"], [name*="postal"]',
  COUNTRY: '[id*="country"], [name*="country"]',
  COMPANY: '[id*="company"], [name*="company"]',
  USERNAME: '[id*="username"], [id*="user"], [name*="username"], [name*="user"]',
} as const

/**
 * Escape special characters in CSS selector
 */
export function escapeSelector(selector: string): string {
  return selector.replace(/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~]/g, '\\$&')
}

/**
 * Build CSS selector from attribute and value
 */
export function buildSelector(attribute: string, value: string): string {
  return `[${attribute}="${escapeSelector(value)}"]`
}

/**
 * Build contains selector (case-insensitive)
 */
export function buildContainsSelector(attribute: string, value: string): string {
  return `[${attribute}*="${value}" i]`
}

/**
 * Match element against selector
 */
export function matchesSelector(element: HTMLElement, selector: string): boolean {
  return element.matches(selector)
}

/**
 * Get closest element matching selector
 */
export function getClosest(element: HTMLElement, selector: string): HTMLElement | null {
  return element.closest(selector)
}

/**
 * Query element by selector
 */
export function querySelector(selector: string, parent: Document | HTMLElement = document): HTMLElement | null {
  return parent.querySelector(selector)
}

/**
 * Query all elements by selector
 */
export function querySelectorAll(selector: string, parent: Document | HTMLElement = document): HTMLElement[] {
  return Array.from(parent.querySelectorAll(selector))
}

/**
 * Get attribute value
 */
export function getAttribute(element: HTMLElement, attribute: string): string | null {
  return element.getAttribute(attribute)
}

/**
 * Get multiple attribute values
 */
export function getAttributes(element: HTMLElement, attributes: string[]): Record<string, string | null> {
  return attributes.reduce(
    (acc, attr) => {
      acc[attr] = getAttribute(element, attr)
      return acc
    },
    {} as Record<string, string | null>,
  )
}

/**
 * Get data attribute value
 */
export function getDataAttribute(element: HTMLElement, key: string): string | undefined {
  return element.dataset[key]
}

/**
 * Get element by id
 */
export function getElementById(id: string): HTMLElement | null {
  return document.getElementById(id)
}

/**
 * Get elements by class name
 */
export function getElementsByClassName(className: string, parent: Document | HTMLElement = document): HTMLElement[] {
  return Array.from(parent.getElementsByClassName(className)) as HTMLElement[]
}

/**
 * Get elements by tag name
 */
export function getElementsByTagName(tagName: string, parent: Document | HTMLElement = document): HTMLElement[] {
  return Array.from(parent.getElementsByTagName(tagName)) as HTMLElement[]
}

/**
 * Build XPath for element
 */
export function getXPath(element: HTMLElement): string {
  if (element.id !== '') return `id("${element.id}")`

  if (element === document.body) return element.tagName.toLowerCase()

  const ix = Array.from(element.parentNode?.childNodes ?? []).indexOf(element) + 1
  return `${getXPath(element.parentNode as HTMLElement)}/${element.tagName.toLowerCase()}[${ix}]`
}

/**
 * Get sibling elements
 */
export function getSiblings(element: HTMLElement): HTMLElement[] {
  return Array.from(element.parentNode?.childNodes ?? []).filter(
    (node): node is HTMLElement => node !== element && node.nodeType === Node.ELEMENT_NODE,
  )
}

/**
 * Get next sibling matching selector
 */
export function getNextSibling(element: HTMLElement, selector?: string): HTMLElement | null {
  let next = element.nextElementSibling as HTMLElement | null
  while (next) {
    if (!selector || matchesSelector(next, selector)) return next
    next = next.nextElementSibling as HTMLElement | null
  }
  return null
}

/**
 * Get previous sibling matching selector
 */
export function getPreviousSibling(element: HTMLElement, selector?: string): HTMLElement | null {
  let prev = element.previousElementSibling as HTMLElement | null
  while (prev) {
    if (!selector || matchesSelector(prev, selector)) return prev
    prev = prev.previousElementSibling as HTMLElement | null
  }
  return null
}
