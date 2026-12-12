<script setup lang="ts">
import { shallowRef, useId, useTemplateRef } from 'vue'
import { usePreferredReducedMotion, useTimeoutFn } from '@vueuse/core'
import UModal from '@nuxt/ui/components/Modal.vue'
import { recapYear } from '@/widgets/christmas-tree/config/christmas-tree.config'
import { useMovieGift } from '@/widgets/christmas-tree/model/use-movie-gift'

const { active } = defineProps<{ detailsId: string; active: boolean }>()
const emit = defineEmits<{ preview: []; focusPreview: []; select: [] }>()
const { movie, unwrap } = useMovieGift()
const open = shallowRef(false)
const opening = shallowRef(false)
const motion = usePreferredReducedMotion()
const trigger = useTemplateRef<HTMLButtonElement>('trigger')
const giftId = useId()

const { start: finishOpening } = useTimeoutFn(() => {
  opening.value = false
  open.value = true
}, 420, { immediate: false })

function preview(event: PointerEvent) {
  if (event.pointerType === 'mouse') emit('preview')
}

function focusPreview() {
  if (trigger.value?.matches(':focus-visible')) emit('focusPreview')
}

function openGift() {
  if (opening.value || open.value) return

  if (movie.value || motion.value === 'reduce') {
    unwrap()
    open.value = true
    return
  }

  unwrap()
  opening.value = true
  finishOpening()
}

function activate() {
  if (active) openGift()
  emit('select')
}
</script>

<template>
  <button
    ref="trigger"
    type="button"
    class="gift"
    :class="{ 'gift--opening': opening, 'gift--opened': movie && !opening }"
    :aria-label="active ? 'Открыть подарок' : 'Подарок под ёлкой'"
    :aria-controls="detailsId"
    :aria-expanded="active"
    :aria-haspopup="active ? 'dialog' : undefined"
    :disabled="opening"
    @pointerenter="preview"
    @focus="focusPreview"
    @click="activate"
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
      <path class="gift-spark" d="M43 32q0-12-10-12 10 0 10-12 0 12 10 12-10 0-10 12Z" fill="#fff1ba" />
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

  <UModal
    v-model:open="open"
    :title="`Твой фильм на ${recapYear + 1} год`"
    description="Новогодний подарок от «Кино и коал»"
    :ui="{ content: 'max-w-sm', title: 'text-3xl leading-tight', body: 'text-center' }"
    :transition="motion !== 'reduce'"
    @after:leave="trigger?.focus({ preventScroll: true })"
  >
    <template #body>
      <div v-if="movie">
        <span class="gift-seal" aria-hidden="true">✦</span>
        <p class="mt-4 text-xl font-bold wrap-break-word">{{ movie.title }}</p>
        <p class="mt-1 text-sm text-muted">{{ movie.year }}</p>
        <p class="mt-4 text-sm text-muted">Сохрани этот фильм для уютного киновечера.</p>
      </div>
      <p v-else>В каталоге пока нет фильмов для подарка.</p>
    </template>
    <template #footer>
      <u-button class="ml-auto" @click="open = false">Готово</u-button>
    </template>
  </UModal>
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

.gift-spark {
  opacity: 0;
  filter: drop-shadow(0 0 5px #ffe0a2);
}

.gift--opened .gift-lid {
  transform: translate(-2%, -13%) rotate(-12deg);
}

@media (hover: hover) {
  .gift:not(.gift--opening):hover .gift-lid {
    transform: translate(-2%, -16%) rotate(-14deg);
  }
}

.gift:focus-visible .gift-lid {
  transform: translate(-2%, -16%) rotate(-14deg);
}

.gift--opening .gift-lid {
  animation: lift-lid 420ms ease-out both;
}

.gift--opening .gift-spark {
  animation: reveal-spark 420ms ease-out both;
}

.gift-seal {
  display: inline-grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border: 1px solid #b07f47;
  border-radius: 50%;
  background: #203d34;
  color: #ffdd96;
  font-size: 1.4rem;
}

@keyframes lift-lid {
  to { transform: translate(-14%, -49%) rotate(-29deg); }
}

@keyframes reveal-spark {
  35%, 75% { opacity: 1; }
  to { opacity: .2; }
}

@media (prefers-reduced-motion: reduce) {
  .gift-lid {
    transition: none;
  }

  .gift--opening .gift-lid,
  .gift--opening .gift-spark {
    animation: none;
  }
}
</style>
