import { reactive, computed } from 'vue'
import { WHATSAPP_NUMBER, CURRENCY } from '../config.js'

// Shared UI-only cart. Checkout opens a prefilled WhatsApp order message.
const state = reactive({
  items: [], // { id, name, price, qty }
  toast: null,
  open: false
})

let toastTimer = null

const count = computed(() => state.items.reduce((n, i) => n + i.qty, 0))
const total = computed(() => state.items.reduce((s, i) => s + i.qty * i.price, 0))

function add(product) {
  const existing = state.items.find((i) => i.id === product.id)
  if (existing) {
    existing.qty += 1
  } else {
    state.items.push({ id: product.id, name: product.name, price: product.price, qty: 1 })
  }
  state.toast = product.name
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (state.toast = null), 2200)
  // open the side cart so the customer sees what they added
  state.open = true
}

function setQty(id, qty) {
  const item = state.items.find((i) => i.id === id)
  if (!item) return
  if (qty <= 0) return remove(id)
  item.qty = qty
}

function remove(id) {
  const idx = state.items.findIndex((i) => i.id === id)
  if (idx > -1) state.items.splice(idx, 1)
}

function clear() {
  state.items.splice(0)
}

function openCart() {
  state.open = true
}
function closeCart() {
  state.open = false
}

// Build the Arabic order message for WhatsApp.
function orderMessage() {
  const lines = state.items.map(
    (i) => `• ${i.name} × ${i.qty} = ${i.qty * i.price} ${CURRENCY}`
  )
  return [
    'السلام عليكم، أودُّ طلبَ المنتجات التالية من شَكران:',
    '',
    ...lines,
    '',
    `المجموع: ${total.value} ${CURRENCY}`,
    '',
    'الاسم: ',
    'العنوان: ',
    'رقم الهاتف: '
  ].join('\n')
}

function checkoutUrl() {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderMessage())}`
}

export function useCart() {
  return {
    cart: state,
    count,
    total,
    add,
    setQty,
    remove,
    clear,
    openCart,
    closeCart,
    orderMessage,
    checkoutUrl
  }
}
