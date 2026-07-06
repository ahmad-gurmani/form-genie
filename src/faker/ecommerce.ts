/**
 * Ecommerce Data Generator
 * Generate ecommerce-related information (products, prices, SKUs)
 */

import { faker } from '@faker-js/faker'

/**
 * Generate product name
 */
export function generateProductName(): string {
  return faker.commerce.productName()
}

/**
 * Generate product description
 */
export function generateProductDescription(): string {
  return faker.commerce.productDescription()
}

/**
 * Generate price
 */
export function generatePrice(min: number = 1, max: number = 1000): number {
  return parseFloat(faker.commerce.price({ min, max, dec: 2 }))
}

/**
 * Generate currency code
 */
export function generateCurrencyCode(): string {
  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY', 'INR', 'MXN']
  return currencies[Math.floor(Math.random() * currencies.length)]
}

/**
 * Generate SKU (Stock Keeping Unit)
 */
export function generateSKU(): string {
  return faker.string.alphanumeric(10).toUpperCase()
}

/**
 * Generate product code
 */
export function generateProductCode(): string {
  return `SKU-${faker.string.alphanumeric(8).toUpperCase()}`
}

/**
 * Generate ISBN
 */
export function generateISBN(): string {
  return faker.commerce.isbn()
}

/**
 * Generate ISBN-10
 */
export function generateISBN10(): string {
  return faker.commerce.isbn({ variant: 10 })
}

/**
 * Generate ISBN-13
 */
export function generateISBN13(): string {
  return faker.commerce.isbn({ variant: 13 })
}

/**
 * Generate EAN (European Article Number)
 */
export function generateEAN(): string {
  return faker.string.numeric(13)
}

/**
 * Generate UPC (Universal Product Code)
 */
export function generateUPC(): string {
  return faker.string.numeric(12)
}

/**
 * Generate barcode
 */
export function generateBarcode(): string {
  return faker.string.numeric(12)
}

/**
 * Generate credit card number
 */
export function generateCreditCardNumber(): string {
  // Generate a valid-looking (but fake) credit card number
  // This is for testing only and won't work for real transactions
  const cardType = ['4532', '5425', '3782', '6011'][Math.floor(Math.random() * 4)]
  const remaining = faker.string.numeric(12)
  return `${cardType}${remaining}`
}

/**
 * Generate credit card brand
 */
export function generateCardBrand(): 'visa' | 'mastercard' | 'amex' | 'discover' {
  const brands: ('visa' | 'mastercard' | 'amex' | 'discover')[] = ['visa', 'mastercard', 'amex', 'discover']
  return brands[Math.floor(Math.random() * brands.length)]
}

/**
 * Generate credit card expiry date
 */
export function generateCardExpiry(): string {
  const month = faker.string.numeric(2).padStart(2, '0')
  const year = faker.string.numeric(2)
  return `${month}/${year}`
}

/**
 * Generate credit card CVV
 */
export function generateCVV(): string {
  return faker.string.numeric(3)
}

/**
 * Generate coupon code
 */
export function generateCouponCode(): string {
  return faker.string.alphanumeric(8).toUpperCase()
}

/**
 * Generate discount percentage
 */
export function generateDiscountPercentage(): number {
  return faker.number.int({ min: 5, max: 90 })
}

/**
 * Generate order ID
 */
export function generateOrderId(): string {
  return `ORD-${Date.now()}-${faker.string.numeric(4)}`
}

/**
 * Generate product category
 */
export function generateProductCategory(): string {
  const categories = [
    'Electronics',
    'Clothing',
    'Books',
    'Home & Garden',
    'Sports & Outdoors',
    'Toys & Games',
    'Beauty & Personal Care',
    'Food & Grocery',
    'Automotive',
    'Office Supplies',
  ]
  return categories[Math.floor(Math.random() * categories.length)]
}

/**
 * Generate shipping method
 */
export function generateShippingMethod(): string {
  const methods = ['Standard (5-7 days)', 'Express (2-3 days)', 'Overnight', 'Local Pickup']
  return methods[Math.floor(Math.random() * methods.length)]
}

/**
 * Generate tracking number
 */
export function generateTrackingNumber(): string {
  return faker.string.alphanumeric(15).toUpperCase()
}

/**
 * Generate full ecommerce profile
 */
export function generateEcommerceProfile(): {
  productName: string
  sku: string
  price: number
  currency: string
  category: string
  cardNumber: string
  cardBrand: 'visa' | 'mastercard' | 'amex' | 'discover'
  cardExpiry: string
  cvv: string
  couponCode: string
  orderId: string
} {
  return {
    productName: generateProductName(),
    sku: generateSKU(),
    price: generatePrice(),
    currency: generateCurrencyCode(),
    category: generateProductCategory(),
    cardNumber: generateCreditCardNumber(),
    cardBrand: generateCardBrand(),
    cardExpiry: generateCardExpiry(),
    cvv: generateCVV(),
    couponCode: generateCouponCode(),
    orderId: generateOrderId(),
  }
}
