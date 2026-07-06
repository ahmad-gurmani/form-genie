/**
 * Finance Data Generator
 * Generate finance-related information (bank accounts, transactions)
 */

import { faker } from '@faker-js/faker'

/**
 * Generate bank account number
 */
export function generateBankAccountNumber(): string {
  return faker.string.numeric(10)
}

/**
 * Generate routing number (US)
 */
export function generateRoutingNumber(): string {
  return faker.string.numeric(9)
}

/**
 * Generate IBAN (International Bank Account Number)
 */
export function generateIBAN(): string {
  return faker.finance.iban()
}

/**
 * Generate SWIFT code
 */
export function generateSWIFT(): string {
  return faker.finance.bic()
}

/**
 * Generate transaction ID
 */
export function generateTransactionId(): string {
  return `TXN-${Date.now()}-${faker.string.numeric(6)}`
}

/**
 * Generate invoice number
 */
export function generateInvoiceNumber(): string {
  return `INV-${faker.string.numeric(6)}`
}

/**
 * Generate purchase order number
 */
export function generatePONumber(): string {
  return `PO-${faker.string.numeric(8)}`
}

/**
 * Generate amount
 */
export function generateAmount(min: number = 0, max: number = 10000): number {
  return parseFloat(faker.number.float({ min, max, fractionDigits: 2 }).toFixed(2))
}

/**
 * Generate tax amount
 */
export function generateTaxAmount(subtotal: number, taxRate: number = 0.1): number {
  return parseFloat((subtotal * taxRate).toFixed(2))
}

/**
 * Generate shipping cost
 */
export function generateShippingCost(): number {
  const costs = [0, 5.99, 9.99, 14.99, 19.99]
  return costs[Math.floor(Math.random() * costs.length)]
}

/**
 * Generate financial data profile
 */
export function generateFinanceProfile(): {
  bankAccountNumber: string
  routingNumber: string
  iban: string
  swift: string
  transactionId: string
  invoiceNumber: string
  amount: number
  currency: string
} {
  return {
    bankAccountNumber: generateBankAccountNumber(),
    routingNumber: generateRoutingNumber(),
    iban: generateIBAN(),
    swift: generateSWIFT(),
    transactionId: generateTransactionId(),
    invoiceNumber: generateInvoiceNumber(),
    amount: generateAmount(),
    currency: getCurrency(),
  }
}

/**
 * Get currency code
 */
function getCurrency(): string {
  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD']
  return currencies[Math.floor(Math.random() * currencies.length)]
}

/**
 * Generate donation amount
 */
export function generateDonationAmount(): number {
  const amounts = [5, 10, 25, 50, 100, 250, 500, 1000]
  return amounts[Math.floor(Math.random() * amounts.length)]
}

/**
 * Generate pledge amount
 */
export function generatePledgeAmount(): number {
  return generateAmount(10, 5000)
}

/**
 * Generate insurance policy number
 */
export function generatePolicyNumber(): string {
  return `POL-${faker.string.numeric(10)}`
}

/**
 * Generate claim number
 */
export function generateClaimNumber(): string {
  return `CLM-${faker.string.numeric(8)}`
}
