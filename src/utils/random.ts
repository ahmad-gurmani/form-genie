/**
 * Random Utilities
 * Random value generation functions
 */

/**
 * Generate random integer between min and max (inclusive)
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * Generate random float between min and max
 */
export function randomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

/**
 * Generate random boolean
 */
export function randomBoolean(): boolean {
  return Math.random() < 0.5
}

/**
 * Generate random choice from options
 */
export function randomChoice<T>(options: T[]): T {
  return options[Math.floor(Math.random() * options.length)]
}

/**
 * Generate random hex color
 */
export function randomHexColor(): string {
  return `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`
}

/**
 * Generate random RGB color
 */
export function randomRgbColor(): string {
  const r = randomInt(0, 255)
  const g = randomInt(0, 255)
  const b = randomInt(0, 255)
  return `rgb(${r}, ${g}, ${b})`
}

/**
 * Generate random date between min and max
 */
export function randomDate(minDate: Date, maxDate: Date): Date {
  return new Date(randomInt(minDate.getTime(), maxDate.getTime()))
}

/**
 * Generate random UUID v4
 */
export function randomUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/**
 * Generate random string of specified length
 */
export function randomString(length: number, charset: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'): string {
  let result = ''
  for (let i = 0; i < length; i++) {
    result += charset.charAt(Math.floor(Math.random() * charset.length))
  }
  return result
}

/**
 * Generate random alphanumeric string
 */
export function randomAlphanumeric(length: number): string {
  return randomString(length, 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789')
}

/**
 * Generate random slug
 */
export function randomSlug(length: number = 10): string {
  return randomString(length, 'abcdefghijklmnopqrstuvwxyz0123456789-').toLowerCase()
}

/**
 * Shuffle array in place
 */
export function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

/**
 * Pick random items from array
 */
export function randomSample<T>(array: T[], count: number): T[] {
  const shuffled = shuffle(array)
  return shuffled.slice(0, Math.min(count, shuffled.length))
}

/**
 * Generate random weighted choice
 */
export function randomWeightedChoice<T>(options: Array<{ value: T; weight: number }>): T {
  const totalWeight = options.reduce((sum, option) => sum + option.weight, 0)
  let random = Math.random() * totalWeight
  for (const option of options) {
    random -= option.weight
    if (random <= 0) return option.value
  }
  return options[options.length - 1].value
}

/**
 * Generate random integer with Gaussian distribution
 */
export function randomGaussian(mean: number = 0, stdDev: number = 1): number {
  // Box-Muller transform
  const u1 = Math.random()
  const u2 = Math.random()
  const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  return z0 * stdDev + mean
}

/**
 * Generate weighted random boolean
 */
export function randomBooleanWeighted(trueWeight: number = 0.5): boolean {
  return Math.random() < trueWeight
}
