<script setup lang="ts">
import { useId } from 'vue'

const starGradientId = useId()
const bulbs = [
  [149, 81], [155, 87], [170, 90], [177, 86],
  [118, 115], [141, 122], [163, 126], [178, 124], [198, 117],
  [102, 155], [119, 165], [138, 171], [161, 174], [184, 171], [205, 162], [216, 155],
  [78, 201], [101, 212], [121, 218], [148, 222], [170, 223], [196, 220], [221, 214], [241, 203],
  [56, 253], [71, 263], [96, 271], [120, 276], [143, 278], [166, 279], [190, 278],
  [213, 273], [236, 267], [258, 256], [270, 247],
] as const
const bulbColors = ['#ffe2a1', '#fff4cf', '#f7a786', '#c4e7d2']
</script>

<template>
  <svg class="garland" viewBox="0 0 320 390" fill="none" aria-hidden="true">
    <defs>
      <linearGradient :id="starGradientId" x1="144" y1="13" x2="174" y2="49" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fff5c8" />
        <stop offset=".44" stop-color="#f8d48a" />
        <stop offset="1" stop-color="#b5773d" />
      </linearGradient>
    </defs>
    <path
      d="M75 73q.7 5 5 6-4.3 1-5 6-.7-5-5-6 4.3-1 5-6Zm166 3q.7 5 5 6-4.3 1-5 6-.7-5-5-6 4.3-1 5-6ZM43 165q.5 4 4 4.5-3.5.5-4 4.5-.5-4-4-4.5 3.5-.5 4-4.5Zm234 59q.7 5 5 6-4.3 1-5 6-.7-5-5-6 4.3-1 5-6ZM26 315q.5 4 4 4.5-3.5.5-4 4.5-.5-4-4-4.5 3.5-.5 4-4.5Zm263 20q.5 4 4 4.5-3.5.5-4 4.5-.5-4-4-4.5 3.5-.5 4-4.5Z"
      fill="#ead6a1"
      opacity=".75"
    />
    <path
      d="M149 81q12 16 28 5m-59 29q40 21 80 2m-96 38q54 38 114 0M78 201q79 44 163 2M56 253q97 55 202 3l12-9"
      stroke="#d7bb78"
      stroke-opacity=".62"
      stroke-width="1"
    />
    <circle
      v-for="([x, y], index) in bulbs"
      :key="`${x}-${y}`"
      class="bulb"
      :cx="x"
      :cy="y"
      :r="index % 3 === 0 ? 2.65 : 2"
      :style="{
        color: bulbColors[index % bulbColors.length],
        animationDelay: `${-(index % 11) * 0.41}s`,
        animationDuration: `${2.8 + (index % 7) * 0.39}s`,
      }"
    />
    <g class="star">
      <path d="M159 10l5.5 13.5 14.5 1-11 9.5 3.5 14-12.5-7.5-12.5 7.5 3.5-14-11-9.5 14.5-1Z" :fill="`url(#${starGradientId})`" stroke="#ffe6aa" stroke-linejoin="round" />
      <path d="M159 13v17l-15-4 15 4-10 14 10-14 10 14-10-14 15-4" stroke="#fff1ba" stroke-width=".85" stroke-linecap="round" />
      <path d="M130 15l3 2m55-2-3 2m-56 25 3-2m55 2-3-2" stroke="#f8d897" stroke-width="1.25" stroke-linecap="round" />
    </g>
  </svg>
</template>

<style scoped>
.garland {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.bulb {
  fill: currentColor;
  filter: drop-shadow(0 0 3px currentColor);
  animation: twinkle ease-in-out infinite alternate;
}

.star {
  filter: drop-shadow(0 0 7px #f4c368) drop-shadow(0 0 18px #e3a343a0);
}

@keyframes twinkle {
  0%, 15% { opacity: .46; }
  66%, 100% { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .bulb {
    animation: none;
    opacity: .88;
  }
}
</style>
