/**
 * Form Detection and Field Types
 * Defines all form-related types for the FormGenie extension
 */

/** Supported HTML input types */
export type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'date'
  | 'url'
  | 'tel'
  | 'search'
  | 'hidden'
  | 'checkbox'
  | 'radio'
  | 'file'
  | 'submit'
  | 'button'
  | 'reset'

/** Form field type classifications */
export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'date'
  | 'url'
  | 'phone'
  | 'address'
  | 'city'
  | 'state'
  | 'zip'
  | 'country'
  | 'company'
  | 'firstname'
  | 'lastname'
  | 'fullname'
  | 'username'
  | 'search'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'file'
  | 'unknown'

/** Detected form field */
export interface FormField {
  id: string // Unique identifier
  element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  type: FieldType
  htmlType: InputType
  name: string
  label?: string
  placeholder?: string
  value: string
  required: boolean
  disabled: boolean
  visible: boolean
  ariaLabel?: string
  autocomplete?: string
}

/** Detected HTML form */
export interface DetectedForm {
  id: string // Unique identifier
  element: HTMLFormElement
  name?: string
  action?: string
  method?: string
  fields: FormField[]
  fieldCount: number
  fillableFieldCount: number
}

/** Form detection result */
export interface FormDetectionResult {
  forms: DetectedForm[]
  totalForms: number
  totalFields: number
  timestamp: number
}

/** Field matching confidence */
export interface FieldMatch {
  field: FormField
  type: FieldType
  confidence: number // 0-1
  reasons: string[]
}
