/**
 * Company Data Generator
 * Generate company-related information
 */

import { faker } from '@faker-js/faker'

/**
 * Generate company name
 */
export function generateCompanyName(): string {
  return faker.company.name()
}

/**
 * Generate company size descriptor
 */
export function generateCompanySize(): 'startup' | 'small' | 'medium' | 'large' | 'enterprise' {
  const rand = Math.random()
  if (rand < 0.2) return 'startup'
  if (rand < 0.4) return 'small'
  if (rand < 0.6) return 'medium'
  if (rand < 0.85) return 'large'
  return 'enterprise'
}

/**
 * Generate number of employees
 */
export function generateNumberOfEmployees(size?: 'startup' | 'small' | 'medium' | 'large' | 'enterprise'): number {
  const sizeOrDefault = size || generateCompanySize()
  
  switch (sizeOrDefault) {
    case 'startup':
      return faker.number.int({ min: 1, max: 50 })
    case 'small':
      return faker.number.int({ min: 51, max: 200 })
    case 'medium':
      return faker.number.int({ min: 201, max: 1000 })
    case 'large':
      return faker.number.int({ min: 1001, max: 5000 })
    case 'enterprise':
      return faker.number.int({ min: 5001, max: 50000 })
  }
}

/**
 * Generate industry
 */
export function generateIndustry(): string {
  const industries = [
    'Technology',
    'Finance',
    'Healthcare',
    'Retail',
    'Manufacturing',
    'Education',
    'Energy',
    'Telecommunications',
    'Transportation',
    'Media & Entertainment',
    'Real Estate',
    'Hospitality',
    'Agriculture',
    'Construction',
    'Legal Services',
  ]
  return industries[Math.floor(Math.random() * industries.length)]
}

/**
 * Generate job title
 */
export function generateJobTitle(): string {
  return faker.person.jobTitle()
}

/**
 * Generate job position level
 */
export function generateJobLevel(): 'entry' | 'mid' | 'senior' | 'lead' | 'manager' | 'director' | 'executive' {
  const rand = Math.random()
  if (rand < 0.25) return 'entry'
  if (rand < 0.45) return 'mid'
  if (rand < 0.65) return 'senior'
  if (rand < 0.75) return 'lead'
  if (rand < 0.85) return 'manager'
  if (rand < 0.92) return 'director'
  return 'executive'
}

/**
 * Generate department
 */
export function generateDepartment(): string {
  const departments = [
    'Engineering',
    'Sales',
    'Marketing',
    'Operations',
    'Finance',
    'HR',
    'Legal',
    'Product',
    'Design',
    'Support',
    'Security',
    'Infrastructure',
  ]
  return departments[Math.floor(Math.random() * departments.length)]
}

/**
 * Generate salary
 */
export function generateSalary(jobLevel?: string): number {
  const level = jobLevel || generateJobLevel()
  
  switch (level) {
    case 'entry':
      return faker.number.int({ min: 35000, max: 55000 })
    case 'mid':
      return faker.number.int({ min: 55000, max: 85000 })
    case 'senior':
      return faker.number.int({ min: 85000, max: 130000 })
    case 'lead':
      return faker.number.int({ min: 120000, max: 160000 })
    case 'manager':
      return faker.number.int({ min: 150000, max: 200000 })
    case 'director':
      return faker.number.int({ min: 200000, max: 300000 })
    case 'executive':
      return faker.number.int({ min: 300000, max: 1000000 })
    default:
      return faker.number.int({ min: 40000, max: 100000 })
  }
}

/**
 * Generate company register number
 */
export function generateCompanyRegisterNumber(): string {
  return faker.string.numeric(10)
}

/**
 * Generate VAT number
 */
export function generateVATNumber(): string {
  const prefix = faker.string.alpha(2).toUpperCase()
  const numbers = faker.string.numeric(11)
  return `${prefix}${numbers}`
}

/**
 * Generate business registration number
 */
export function generateBusinessRegisterNumber(): string {
  return faker.string.numeric(9)
}

/**
 * Generate company catchphrase
 */
export function generateCatchphrase(): string {
  return faker.company.catchPhrase()
}

/**
 * Generate company description
 */
export function generateCompanyDescription(): string {
  return faker.company.catchPhrase()
}

/**
 * Generate full company profile
 */
export function generateCompanyProfile(): {
  name: string
  industry: string
  size: 'startup' | 'small' | 'medium' | 'large' | 'enterprise'
  numberOfEmployees: number
  jobTitle: string
  jobLevel: 'entry' | 'mid' | 'senior' | 'lead' | 'manager' | 'director' | 'executive'
  department: string
  salary: number
} {
  const size = generateCompanySize()
  
  return {
    name: generateCompanyName(),
    industry: generateIndustry(),
    size,
    numberOfEmployees: generateNumberOfEmployees(size),
    jobTitle: generateJobTitle(),
    jobLevel: generateJobLevel(),
    department: generateDepartment(),
    salary: generateSalary(),
  }
}
