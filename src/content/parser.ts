/**
 * Form Parser
 * Parses HTML forms and extracts field information
 */

import type { DetectedForm, FormField, InputType } from '../types/form.js'
import { generateId, getAllForms, getFormFields, getLabel, isDisabled, isHidden, isRequired } from '@utils/dom.js'
import { matchFieldType } from './matcher'

/**
 * Parse all forms on the page
 */
export function parseAllForms(): DetectedForm[] {
  const forms = getAllForms()
  return forms.map((form) => parseForm(form))
}

/**
 * Parse single form
 */
export function parseForm(formElement: HTMLFormElement): DetectedForm {
  const fields = parseFormFields(formElement)
  const fillableFields = fields.filter((f) => isFillableField(f))

  return {
    id: generateId('form'),
    element: formElement,
    name: formElement.name || formElement.id || undefined,
    action: formElement.action,
    method: formElement.method,
    fields,
    fieldCount: fields.length,
    fillableFieldCount: fillableFields.length,
  }
}

/**
 * Parse form fields
 */
export function parseFormFields(formElement: HTMLFormElement): FormField[] {
  const fieldElements = getFormFields(formElement)

  return fieldElements.map((element) => parseField(element))
}

/**
 * Parse single field
 */
export function parseField(element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): FormField {
  const type = matchFieldType(element)
  const htmlType = (element as HTMLInputElement).type || 'text'

  return {
    id: generateId('field'),
    element,
    type,
    htmlType: htmlType as InputType,
    name: element.name || '',
    label: getLabel(element),
    placeholder: ((element as HTMLInputElement).placeholder || undefined),
    value: element.value || '',
    required: isRequired(element),
    disabled: isDisabled(element),
    visible: !isHidden(element),
    ariaLabel: element.getAttribute('aria-label') || undefined,
    autocomplete: element.getAttribute('autocomplete') || undefined,
  }
}

/**
 * Check if field is fillable
 */
export function isFillableField(field: FormField): boolean {
  // Don't fill hidden fields
  if (!field.visible) return false

  // Don't fill disabled fields
  if (field.disabled) return false

  // Don't fill file inputs
  if (field.htmlType === 'file') return false

  // Don't fill already filled fields
  if (field.value && field.value.trim().length > 0) return false

  // All other fields are fillable
  return true
}

/**
 * Filter fields by type
 */
export function getFieldsByType(fields: FormField[], type: string): FormField[] {
  return fields.filter((f) => f.type === type)
}

/**
 * Get required fields
 */
export function getRequiredFields(fields: FormField[]): FormField[] {
  return fields.filter((f) => f.required)
}

/**
 * Get optional fields
 */
export function getOptionalFields(fields: FormField[]): FormField[] {
  return fields.filter((f) => !f.required)
}

/**
 * Get visible fields
 */
export function getVisibleFields(fields: FormField[]): FormField[] {
  return fields.filter((f) => f.visible)
}

/**
 * Get fillable fields
 */
export function getFillableFields(fields: FormField[]): FormField[] {
  return fields.filter(isFillableField)
}

/**
 * Get form field by name
 */
export function getFieldByName(fields: FormField[], name: string): FormField | undefined {
  return fields.find((f) => f.name.toLowerCase().includes(name.toLowerCase()))
}

/**
 * Get form field by ID
 */
export function getFieldById(fields: FormField[], id: string): FormField | undefined {
  return fields.find((f) => f.element.id === id)
}

/**
 * Get form field by label
 */
export function getFieldByLabel(fields: FormField[], label: string): FormField | undefined {
  return fields.find((f) => f.label?.toLowerCase().includes(label.toLowerCase()))
}

/**
 * Validate form structure
 */
export function isValidForm(form: DetectedForm): boolean {
  return form.fieldCount > 0 && form.fillableFieldCount > 0
}

/**
 * Get form summary
 */
export function getFormSummary(form: DetectedForm): string {
  return `Form "${form.name || 'Unnamed'}" with ${form.fieldCount} field(s) (${form.fillableFieldCount} fillable)`
}
