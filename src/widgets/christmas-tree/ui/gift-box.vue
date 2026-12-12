<script setup lang="ts">
import { useId } from 'vue'

defineProps<{ detailsId: string; active: boolean }>()
const emit = defineEmits<{ preview: []; focusPreview: []; select: [] }>()
const giftId = useId()

function preview(event: PointerEvent) {
  if (event.pointerType === 'mouse') emit('preview')
}

function focusPreview(event: FocusEvent) {
  if ((event.currentTarget as HTMLButtonElement).matches(':focus-visible')) emit('focusPreview')
}
</script>

<template>
  <button
    type="button"
    class="gift"
    :class="{ 'gift--active': active }"
    aria-label="Поздравить коалу с Новым годом"
    :aria-controls="detailsId"
    :aria-expanded="active"
    @pointerenter="preview"
    @focus="focusPreview"
    @click="emit('select')"
  >
    <svg class="gift-art" viewBox="0 0 84 72" fill="none" aria-hidden="true">
      <defs>
        <linearGradient :id="`${giftId}-paper`" x1="13" y1="22" x2="78" y2="69" gradientUnits="userSpaceOnUse">
          <stop stop-color="#df7360" />
          <stop offset=".54" stop-color="#ac4046" />
          <stop offset="1" stop-color="#732d39" />
        </linearGradient>
        <linearGradient :id="`${giftId}-ribbon`" x1="10" y1="16" x2="76" y2="66" gradientUnits="userSpaceOnUse">
          <stop stop-color="#fff1ba" />
          <stop offset="1" stop-color="#d69753" />
        </linearGradient>
      </defs>
      <ellipse cx="43" cy="66" rx="33" ry="3" fill="#172f25" opacity=".58" />
      <path d="M12 30l51-2 12 3-2 30-22 5-37-4Z" :fill="`url(#${giftId}-paper)`" stroke="#ef9a83" />
      <path d="m51 39 24-8-2 30-22 5Z" fill="#65283a" opacity=".54" />
      <path
        d="M29 36l10 1v27l-10-1Zm22 18 23-5v5l-23 5-37-4v-5Z"
        :fill="`url(#${giftId}-ribbon)`"
      />
      <g class="gift-lid">
        <path d="m9 30 25-9 44 6v10l-27 8-42-5Z" :fill="`url(#${giftId}-paper)`" stroke="#efa68b" stroke-linejoin="round" />
        <path d="m9 30 42 5 27-8m-27 8v10" stroke="#fcb99c" stroke-opacity=".65" />
        <path d="m25 32 24-9 9 1-24 10v9l-9-1Z" :fill="`url(#${giftId}-ribbon)`" />
        <path
          d="M39 25c-12 0-19-4-19-10 0-3 2-5 5-5 6 0 11 8 14 15Zm0 0c1-8 5-16 12-16 4 0 6 2 5 5-1 5-9 9-17 11Z"
          :stroke="`url(#${giftId}-ribbon)`"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <ellipse cx="39" cy="25" rx="3.3" ry="2.3" :fill="`url(#${giftId}-ribbon)`" />
      </g>
    </svg>
  </button>
</template>

<style scoped>
.gift {
  position: absolute;
  z-index: 1;
  top: 87.6%;
  left: 73.75%;
  width: max(28px, 23%);
  padding: 0;
  border: 0;
  border-radius: .4rem;
  translate: -50% -50%;
  cursor: pointer;
  touch-action: manipulation;
}

.gift:focus-visible {
  outline: 2px solid #fff3cc;
}

.gift-art {
  overflow: visible;
  pointer-events: none;
}

.gift-lid {
  transform-box: fill-box;
  transform-origin: 12% 90%;
  transition: transform 170ms ease-out;
}

.gift--active .gift-lid {
  transform: translate(-2%, -16%) rotate(-14deg);
}

@media (prefers-reduced-motion: reduce) {
  .gift-lid {
    transition: none;
  }
}
</style>
