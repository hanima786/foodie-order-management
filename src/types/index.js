// MenuItem
/**
 * @typedef {Object} MenuItem
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {number} price
 * @property {string} category
 * @property {string} image
 * @property {boolean} available
 */

// CartItem
/**
 * @typedef {MenuItem & {
 *   quantity: number
 * }} CartItem
 */

// Order
/**
 * @typedef {Object} Order
 * @property {string} id
 * @property {CartItem[]} items
 * @property {number} total
 * @property {{
 *   name: string,
 *   email: string,
 *   phone: string,
 *   address: string
 * }} customerInfo
 * @property {'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered'} status
 * @property {Date} createdAt
 */

// User
/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} email
 * @property {'admin' | 'customer'} role
 */
