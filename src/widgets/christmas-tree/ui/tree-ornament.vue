<script setup lang="ts">
import { computed } from 'vue'
import { treeHeight, treeWidth } from '@/widgets/christmas-tree/config/christmas-tree.config'
import type { TreeOrnamentData } from '@/widgets/christmas-tree/model/christmas-statistics'

const { ornament, active, pinned, detailsId } = defineProps<{
  ornament: TreeOrnamentData
  active: boolean
  pinned: boolean
  detailsId: string
}>()
const emit = defineEmits<{
  preview: [visible: boolean]
  focusPreview: [visible: boolean]
  toggle: []
}>()

const position = computed(() => ({
  left: `${ornament.position.x / treeWidth * 100}%`,
  top: `${ornament.position.y / treeHeight * 100}%`,
}))
const label = computed(() => [ornament.label, ornament.names?.join(', '), ornament.value].filter(Boolean).join(': '))

function enter(event: PointerEvent) {
  if (event.pointerType === 'mouse') emit('preview', true)
}

function focus(event: FocusEvent) {
  if ((event.currentTarget as HTMLElement).matches(':focus-visible')) emit('focusPreview', true)
}
</script>

<template>
  <button
    type="button"
    class="ornament"
    :class="[`ornament--${ornament.color}`, { 'ornament--active': active }]"
    :style="position"
    :aria-label="label"
    :aria-pressed="pinned"
    :aria-controls="detailsId"
    @pointerenter="enter"
    @pointerleave="emit('preview', false)"
    @focus="focus"
    @blur="emit('focusPreview', false)"
    @click="emit('toggle')"
  >
    <span
      class="glass"
      :class="{ 'glass--with-artwork': ornament.artwork }"
      :style="ornament.artwork ? { '--ornament-artwork': `url('${ornament.artwork}')` } : undefined"
      aria-hidden="true"
    >
      <svg v-if="ornament.color === 'gold'" class="glass-count" viewBox="0 0 32 32">
        <text
          x="16"
          y="16"
          text-anchor="middle"
          dominant-baseline="central"
          :textLength="Math.min(24, ornament.value.length * 9)"
          lengthAdjust="spacingAndGlyphs"
        >{{ ornament.value }}</text>
      </svg>
      <span v-else-if="!ornament.artwork && ornament.initial" class="glass-initial">
        {{ ornament.initial }}
      </span>
    </span>
  </button>
</template>

<style scoped>
.ornament {
  position: absolute;
  z-index: 1;
  display: grid;
  place-items: center;
  width: max(24px, 16%);
  aspect-ratio: 1;
  padding: 0;
  border: 0;
  border-radius: 50%;
  translate: -50% -50%;
  cursor: pointer;
  touch-action: manipulation;
}

.ornament--gold {
  --glass-light: #ffe5a0;
  --glass-mid: #d29a42;
  --glass-dark: #75451b;
}

.ornament--red {
  --glass-light: #ffb398;
  --glass-mid: #c95551;
  --glass-dark: #6d2434;
}

.ornament--blue {
  --glass-light: #c6f2f0;
  --glass-mid: #5da8bb;
  --glass-dark: #214766;
}

.glass {
  position: relative;
  width: 68%;
  aspect-ratio: 1;
  border: 1px solid color-mix(in srgb, var(--glass-light), transparent 30%);
  border-radius: 50%;
  background:
    radial-gradient(ellipse at 29% 24%, #fff8 0%, #fff0 33%),
    radial-gradient(ellipse at 68% 88%, var(--glass-mid), transparent 64%),
    radial-gradient(circle at 34% 27%, var(--glass-light), var(--glass-mid) 42%, var(--glass-dark) 84%);
  box-shadow: inset 0 -2px 3px #1a112962, 0 2px 4px #071911b8;
  transition: transform 160ms ease, filter 160ms ease;
}

.glass--with-artwork {
  background:
    radial-gradient(ellipse at 29% 24%, #fff8, #fff0 33%),
    radial-gradient(
      circle at 34% 27%,
      color-mix(in srgb, var(--glass-light), transparent 83%),
      color-mix(in srgb, var(--glass-mid), transparent 78%) 58%,
      color-mix(in srgb, var(--glass-dark), transparent 38%)
    ),
    var(--ornament-artwork) center 44% / cover no-repeat;
}

.glass-initial {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: #fff3dc;
  font-size: clamp(.625rem, 1.65vw, .95rem);
  font-weight: 700;
  line-height: 1;
  text-shadow: 0 1px 2px var(--glass-dark);
}

.glass-count {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  fill: #3e250e;
  stroke: #fff4d280;
  stroke-width: .45;
  paint-order: stroke;
  font-family: var(--font-amatic);
  font-size: 24px;
  font-weight: 700;
}

.glass::before {
  position: absolute;
  bottom: 96%;
  left: 36%;
  width: 29%;
  height: 18%;
  border-radius: 35% 35% 15% 15%;
  background: linear-gradient(90deg, #926136, #ffdb91 50%, #b8874e);
  box-shadow: 0 -2px 0 -1px #fde2a2;
  content: '';
}

.glass::after {
  position: absolute;
  inset: 11% 22% 48% 16%;
  border-top: 1px solid #fff9;
  border-radius: 50%;
  rotate: -25deg;
  content: '';
}

.ornament--active .glass,
.ornament:focus-visible .glass {
  transform: scale(1.13);
  filter: drop-shadow(0 0 5px var(--glass-light));
}

.ornament:focus-visible {
  outline: 2px solid #fff3cc;
  outline-offset: -2px;
}

@media (prefers-reduced-motion: reduce) {
  .glass {
    transition: none;
  }
}
</style>
