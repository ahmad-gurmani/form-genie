/**
 * Message Types
 * Defines message structures for communication between extension components
 */

/** Message action types */
export type MessageType =
  | 'DETECT_FORMS'
  | 'FILL_FORMS'
  | 'CLEAR_FORMS'
  | 'GET_PROFILES'
  | 'CREATE_PROFILE'
  | 'UPDATE_PROFILE'
  | 'DELETE_PROFILE'
  | 'GET_SETTINGS'
  | 'UPDATE_SETTINGS'
  | 'GET_PROFILE_DATA'
  | 'HIGHLIGHT_FIELDS'
  | 'CLEAR_HIGHLIGHT'
  | 'ANALYTICS_EVENT'
  | 'CONTEXT_MENU_CLICK'
  | 'KEYBOARD_SHORTCUT'
  | 'RESPONSE_ERROR'
  | 'RESPONSE_SUCCESS'

/** Base message structure */
export interface BaseMessage {
  type: MessageType
  id?: string
  timestamp?: number
}

/** Message with payload */
export interface Message<T = unknown> extends BaseMessage {
  payload?: T
}

/** Message response */
export interface MessageResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  timestamp?: number
}

/** Detect forms message */
export interface DetectFormsMessage extends BaseMessage {
  type: 'DETECT_FORMS'
}

/** Fill forms message */
export interface FillFormsMessage extends BaseMessage {
  type: 'FILL_FORMS'
  payload: {
    profileId: string
    formIds?: string[]
    fieldIds?: string[]
  }
}

/** Clear forms message */
export interface ClearFormsMessage extends BaseMessage {
  type: 'CLEAR_FORMS'
  payload: {
    formIds?: string[]
    fieldIds?: string[]
  }
}

/** Analytics event message */
export interface AnalyticsEventMessage extends BaseMessage {
  type: 'ANALYTICS_EVENT'
  payload: {
    event: string
    category: string
    label?: string
    value?: number
    properties?: Record<string, unknown>
  }
}

/** Context menu action message */
export interface ContextMenuMessage extends BaseMessage {
  type: 'CONTEXT_MENU_CLICK'
  payload: {
    action: 'fill' | 'clear' | 'settings'
    menuItemId: string
  }
}

/** Keyboard shortcut message */
export interface KeyboardShortcutMessage extends BaseMessage {
  type: 'KEYBOARD_SHORTCUT'
  payload: {
    command: 'fill_forms' | 'clear_forms'
  }
}
