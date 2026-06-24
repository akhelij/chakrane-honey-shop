import { reactive } from 'vue'

// Tiny UI-only cart (no checkout). Shared singleton across components.
const state = reactive({
  count: 0,
  items: [],
  toast: null
})

let toastTimer = null

export function useCart() {
  function add(product) {
    state.count += 1
    state.items.push(product.id)
    state.toast = product.name
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      state.toast = null
    }, 2400)
  }

  return { cart: state, add }
}
