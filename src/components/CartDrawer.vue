<script setup>
import { useCart } from '../composables/useCart.js'
import { CURRENCY } from '../config.js'

const { cart, total, setQty, remove, closeCart, checkoutUrl } = useCart()
</script>

<template>
  <Teleport to="body">
    <Transition name="cart-fade">
      <div v-if="cart.open" class="cart-backdrop" @click="closeCart" />
    </Transition>

    <Transition name="cart-slide">
      <aside v-if="cart.open" class="cart" role="dialog" aria-modal="true" aria-label="سلّة الطلبات">
        <header class="cart__head">
          <h2 class="cart__title">سلّتك</h2>
          <button class="cart__close" type="button" @click="closeCart" aria-label="إغلاق السلّة">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
          </button>
        </header>

        <div v-if="cart.items.length" class="cart__list">
          <div v-for="i in cart.items" :key="i.id" class="cart__item">
            <div class="cart__info">
              <span class="cart__name">{{ i.name }}</span>
              <span class="cart__unit">{{ i.price }} {{ CURRENCY }}</span>
            </div>
            <div class="cart__qty" role="group" aria-label="الكمية">
              <button type="button" @click="setQty(i.id, i.qty - 1)" aria-label="إنقاص">−</button>
              <span class="cart__num">{{ i.qty }}</span>
              <button type="button" @click="setQty(i.id, i.qty + 1)" aria-label="زيادة">+</button>
            </div>
            <span class="cart__line">{{ i.price * i.qty }} {{ CURRENCY }}</span>
            <button class="cart__remove" type="button" @click="remove(i.id)" aria-label="حذف">حذف</button>
          </div>
        </div>

        <p v-else class="cart__empty">سلّتُك فارغةٌ بعد. اختَر نوعَ عسلِك المفضّل.</p>

        <footer v-if="cart.items.length" class="cart__foot">
          <div class="cart__total">
            <span>المجموع</span>
            <span class="cart__total-val">{{ total }} {{ CURRENCY }}</span>
          </div>
          <a class="cart__wa" :href="checkoutUrl()" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true" class="cart__wa-ico">
              <path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.06c-.24.68-1.42 1.32-1.95 1.36-.5.05-.97.24-3.27-.68-2.77-1.09-4.5-3.94-4.64-4.13-.13-.19-1.1-1.46-1.1-2.79s.7-1.98.94-2.25c.24-.27.53-.34.71-.34l.5.01c.16.01.38-.06.59.45.24.58.81 2 .88 2.14.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.27.72 1.19 1.55 1.93 1.07.95 1.97 1.25 2.25 1.39.28.14.44.12.6-.07.16-.19.69-.81.88-1.09.18-.27.37-.22.62-.13.25.09 1.6.76 1.87.9.27.14.45.2.52.31.07.12.07.66-.17 1.34Z" />
            </svg>
            <span>أكمِل الطلب عبر واتساب</span>
          </a>
          <p class="cart__hint">يَفتحُ واتساب برسالةٍ جاهزة — أضِف اسمَك وعنوانَك ثم أرسِل.</p>
        </footer>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.cart-backdrop {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: rgba(40, 26, 12, 0.45);
  backdrop-filter: blur(2px);
}

.cart {
  position: fixed;
  inset-block: 0;
  inset-inline-end: 0;
  z-index: 71;
  width: min(420px, 92vw);
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #fdf7ea 0%, #f5e8cf 100%);
  box-shadow: -24px 0 60px -30px rgba(40, 26, 12, 0.7);
}

.cart__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.3rem 1.4rem;
  border-bottom: 1px solid rgba(169, 110, 24, 0.18);
}
.cart__title {
  margin: 0;
  font-family: var(--font-ar-display);
  font-weight: 700;
  font-size: 1.7rem;
  color: var(--ink);
}
.cart__close {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: none;
  background: rgba(169, 110, 24, 0.1);
  border-radius: 50%;
  color: var(--amber-900);
  cursor: pointer;
  transition: background 0.2s;
}
.cart__close:hover { background: rgba(169, 110, 24, 0.2); }
.cart__close svg { width: 18px; height: 18px; }

.cart__list {
  flex: 1;
  overflow-y: auto;
  padding: 0.6rem 1.4rem;
}
.cart__item {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'info qty'
    'line remove';
  align-items: center;
  gap: 0.5rem 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid rgba(169, 110, 24, 0.12);
}
.cart__info { grid-area: info; display: flex; flex-direction: column; gap: 0.15rem; }
.cart__name { font-family: var(--font-ar-display); font-weight: 700; font-size: 1.2rem; color: var(--ink); }
.cart__unit { font-family: var(--font-ar); font-size: 0.9rem; color: var(--ink-soft); }

.cart__qty {
  grid-area: qty;
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(169, 110, 24, 0.25);
  border-radius: 999px;
  padding: 0.15rem;
}
.cart__qty button {
  width: 30px;
  height: 30px;
  border: none;
  background: transparent;
  font-size: 1.2rem;
  line-height: 1;
  color: var(--amber-900);
  cursor: pointer;
  border-radius: 50%;
  transition: background 0.2s;
}
.cart__qty button:hover { background: rgba(169, 110, 24, 0.15); }
.cart__num { min-width: 1.6em; text-align: center; font-family: var(--font-ar); font-weight: 700; }

.cart__line { grid-area: line; font-family: var(--font-ar); font-weight: 700; color: var(--amber-700); }
.cart__remove {
  grid-area: remove;
  justify-self: end;
  border: none;
  background: none;
  font-family: var(--font-ar);
  font-size: 0.9rem;
  color: var(--clay-600);
  cursor: pointer;
  opacity: 0.8;
}
.cart__remove:hover { opacity: 1; text-decoration: underline; }

.cart__empty {
  flex: 1;
  display: grid;
  place-items: center;
  text-align: center;
  font-family: var(--font-ar);
  font-size: 1.1rem;
  color: var(--ink-soft);
  padding: 2rem;
}

.cart__foot {
  padding: 1.2rem 1.4rem calc(1.2rem + env(safe-area-inset-bottom));
  border-top: 1px solid rgba(169, 110, 24, 0.2);
  background: rgba(255, 250, 240, 0.6);
}
.cart__total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-family: var(--font-ar);
  font-size: 1.1rem;
  color: var(--ink);
  margin-bottom: 0.9rem;
}
.cart__total-val { font-family: var(--font-ar-display); font-weight: 700; font-size: 1.5rem; color: var(--amber-700); }

.cart__wa {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  width: 100%;
  font-family: var(--font-ar);
  font-weight: 700;
  font-size: 1.1rem;
  color: #fff;
  background: linear-gradient(180deg, #38c66e 0%, #25a85a 100%);
  border-radius: 14px;
  padding: 0.85em 1rem;
  text-decoration: none;
  box-shadow: 0 12px 26px -14px rgba(37, 168, 90, 0.9);
  transition: transform 0.2s var(--ease-soft), filter 0.2s;
}
.cart__wa:hover { transform: translateY(-2px); filter: brightness(1.04); }
.cart__wa-ico { width: 22px; height: 22px; }

.cart__hint {
  margin: 0.7rem 0 0;
  font-family: var(--font-ar);
  font-size: 0.85rem;
  color: var(--ink-soft);
  text-align: center;
}

/* transitions */
.cart-fade-enter-active, .cart-fade-leave-active { transition: opacity 0.35s ease; }
.cart-fade-enter-from, .cart-fade-leave-to { opacity: 0; }
.cart-slide-enter-active, .cart-slide-leave-active { transition: transform 0.4s var(--ease-soft); }
.cart-slide-enter-from, .cart-slide-leave-to { transform: translateX(100%); }
</style>
