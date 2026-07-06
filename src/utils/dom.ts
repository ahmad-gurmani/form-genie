/**
 * DOM Utilities
 * Helper functions for DOM manipulation and traversal
 */

/**
 * Get all form elements in the page
 */
export function getAllForms(): HTMLFormElement[] {
  return Array.from(document.querySelectorAll('form'))
}

/**
 * Get all form fields (inputs, selects, textareas)
 */
export function getAllFormFields(): (HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement)[] {
  const inputs = Array.from(document.querySelectorAll('input:not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="hidden"])')) as HTMLInputElement[]
  const selects = Array.from(document.querySelectorAll('select')) as HTMLSelectElement[]
  const textareas = Array.from(document.querySelectorAll('textarea')) as HTMLTextAreaElement[]
  return [...inputs, ...selects, ...textareas]
}

/**
 * Get form fields within a specific form
 */
export function getFormFields(form: HTMLFormElement): (HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement)[] {
  const inputs = Array.from(form.querySelectorAll('input:not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="hidden"])')) as HTMLInputElement[]
  const selects = Array.from(form.querySelectorAll('select')) as HTMLSelectElement[]
  const textareas = Array.from(form.querySelectorAll('textarea')) as HTMLTextAreaElement[]
  return [...inputs, ...selects, ...textareas]
}

/**
 * Check if element is visible on page
 */
export function isVisible(element: HTMLElement): boolean {
  if (!element.offsetParent) return false
  if (getComputedStyle(element).visibility === 'hidden') return false
  if (getComputedStyle(element).display === 'none') return false
  return true
}

/**
 * Check if element is hidden
 */
export function isHidden(element: HTMLElement): boolean {
  return !isVisible(element)
}

/**
 * Check if element is disabled
 */
export function isDisabled(element: HTMLElement): boolean {
  return (
    element.hasAttribute('disabled') ||
    (element as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | HTMLButtonElement).disabled === true
  )
}

/**
 * Get element label text
 */
export function getLabel(element: HTMLElement): string | undefined {
  // Check for associated label
  if ('id' in element && element.id) {
    const label = document.querySelector(`label[for="${element.id}"]`)
    if (label) return label.textContent || undefined
  }

  // Check for parent label
  const parentLabel = element.closest('label')
  if (parentLabel) return parentLabel.textContent || undefined

  return undefined
}

/**
 * Generate unique ID for element
 */
export function generateId(prefix: string = 'fg'): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Focus element with smooth scroll
 */
export function focusElement(element: HTMLElement): void {
  element.scrollIntoView({ behavior: 'smooth', block: 'center' })
  element.focus()
}

/**
 * Trigger change event on element
 */
export function triggerChangeEvent(element: HTMLElement): void {
  const event = new Event('change', { bubbles: true })
  element.dispatchEvent(event)
}

/**
 * Trigger input event on element
 */
export function triggerInputEvent(element: HTMLElement): void {
  const event = new Event('input', { bubbles: true })
  element.dispatchEvent(event)
}

/**
 * Set element value and trigger events
 */
export function setElementValue(element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement, value: string | number): void {
  element.value = String(value)
  triggerInputEvent(element)
  triggerChangeEvent(element)
}

/**
 * Check if element is a checkbox
 */
export function isCheckbox(element: HTMLElement): element is HTMLInputElement {
  return element instanceof HTMLInputElement && element.type === 'checkbox'
}

/**
 * Check if element is a radio button
 */
export function isRadio(element: HTMLElement): element is HTMLInputElement {
  return element instanceof HTMLInputElement && element.type === 'radio'
}

/**
 * Get parent form of element
 */
export function getParentForm(element: HTMLElement): HTMLFormElement | null {
  return element.closest('form')
}

/**
 * Get all checkboxes in a form or page
 */
export function getCheckboxes(parent: HTMLElement | Document = document): HTMLInputElement[] {
  return Array.from(parent.querySelectorAll('input[type="checkbox"]'))
}

/**
 * Get all radio buttons in a form or page
 */
export function getRadioButtons(parent: HTMLElement | Document = document): HTMLInputElement[] {
  return Array.from(parent.querySelectorAll('input[type="radio"]'))
}

/**
 * Get radio button group by name
 */
export function getRadioGroup(name: string): HTMLInputElement[] {
  return Array.from(document.querySelectorAll(`input[type="radio"][name="${name}"]`))
}

/**
 * Check if element is required
 */
export function isRequired(element: HTMLElement): boolean {
  return element.hasAttribute('required') || element.hasAttribute('aria-required')
}
