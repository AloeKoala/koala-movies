<script setup lang="ts">
import { boostyUrl } from '@/shared/config/boosty'
</script>

<template>
  <p class="boosty-callout">
    <span class="boosty-star" aria-hidden="true">✦</span>
    Поздравь коалу с Новым годом
    <span class="boosty-star" aria-hidden="true">✦</span>
    <a
      :href="boostyUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="boosty-link"
    >Подпишись на Бусти</a>
  </p>
</template>

<style scoped>
.boosty-callout {
  color: var(--paper);
  font-size: .75rem;
  font-weight: 700;
  line-height: 1.25;
}

.boosty-star,
.boosty-link {
  color: var(--foil);
}

.boosty-link {
  display: table;
  margin: .2rem auto 0;
  text-decoration: underline;
  text-underline-offset: .15em;
}
</style>
