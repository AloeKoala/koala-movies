<script setup lang="ts">
import { computed, shallowRef, useId, useTemplateRef, watch } from 'vue'
import { onClickOutside } from '@vueuse/core'
import koala from '@/widgets/christmas-tree/assets/koala.webp'
import tree from '@/widgets/christmas-tree/assets/tree.webp'
import { recapYear } from '@/widgets/christmas-tree/config/christmas-tree.config'
import { useChristmasStatistics } from '@/widgets/christmas-tree/model/christmas-statistics'
import GiftBoostyCallout from '@/widgets/christmas-tree/ui/gift-boosty-callout.vue'
import MovieGift from '@/widgets/christmas-tree/ui/movie-gift.vue'
import TreeGarland from '@/widgets/christmas-tree/ui/tree-garland.vue'
import TreeOrnament from '@/widgets/christmas-tree/ui/tree-ornament.vue'

const ornaments = useChristmasStatistics()
const treeId = useId()
const giftDetailsId = 'gift'
const panel = useTemplateRef<HTMLElement>('panel')
const details = useTemplateRef<HTMLElement>('details')
const hoveredId = shallowRef<string>()
const focusedId = shallowRef<string>()
const pinnedId = shallowRef<string>()

const activeDetailsId = computed(() => {
  if (hoveredId.value === giftDetailsId) return giftDetailsId
  return pinnedId.value ?? hoveredId.value ?? focusedId.value
})

function dismissDetails() {
  hoveredId.value = undefined
  focusedId.value = undefined
  pinnedId.value = undefined
}

function toggleDetails(id: string) {
  if (pinnedId.value === id) {
    dismissDetails()
    return
  }

  pinnedId.value = id
}

function leaveGiftFocus(event: FocusEvent) {
  const next = event.relatedTarget
  if (focusedId.value === giftDetailsId && !(next instanceof Node && panel.value?.contains(next))) {
    focusedId.value = undefined
  }
}

onClickOutside(panel, dismissDetails)

watch(activeDetailsId, () => {
  const activeDetails = details.value?.querySelector<HTMLElement>('.details-pane[aria-hidden="false"]')
  if (activeDetails) activeDetails.scrollTop = 0
}, { flush: 'post' })
</script>

<template>
  <aside
    ref="panel"
    class="christmas-tree"
    :aria-labelledby="`${treeId}-heading`"
    @keydown.esc="dismissDetails"
    @pointerleave="hoveredId = undefined"
    @focusout="leaveGiftFocus"
  >
    <header class="masthead">
      <p class="edition">
        <span aria-hidden="true">✦</span> Зимний киносеанс <span aria-hidden="true">✦</span>
      </p>
      <h2 :id="`${treeId}-heading`" class="heading">Итоги <span>{{ recapYear }}</span></h2>
    </header>

    <div class="scene">
      <img class="illustration tree-art" :src="tree" alt="" width="640" height="780" />
      <tree-garland />
      <img class="illustration koala-art" :src="koala" alt="" width="1234" height="1275" />
      <tree-ornament
        v-for="ornament in ornaments"
        :key="ornament.id"
        :ornament="ornament"
        :active="activeDetailsId === ornament.id"
        :pinned="pinnedId === ornament.id"
        :details-id="`${treeId}-details`"
        @preview="hoveredId = $event ? ornament.id : undefined"
        @focus-preview="focusedId = $event ? ornament.id : undefined"
        @toggle="toggleDetails(ornament.id)"
      />
      <movie-gift
        :details-id="`${treeId}-details`"
        :active="activeDetailsId === giftDetailsId"
        @preview="hoveredId = giftDetailsId"
        @focus-preview="focusedId = giftDetailsId"
        @select="pinnedId = giftDetailsId"
      />
    </div>

    <div class="details-frame">
      <div :id="`${treeId}-details`" ref="details" class="details" aria-live="polite">
        <div
          v-for="ornament in ornaments"
          :key="ornament.id"
          class="details-pane"
          :aria-hidden="activeDetailsId !== ornament.id"
          :tabindex="pinnedId === ornament.id ? 0 : undefined"
          :aria-label="pinnedId === ornament.id ? 'Статистика на шаре' : undefined"
        >
          <p class="details-label">
            <span class="details-dot" :class="`details-dot--${ornament.color}`" aria-hidden="true" />
            {{ ornament.label }}
          </p>
          <ul v-if="ornament.names" class="details-names">
            <li v-for="(name, index) in ornament.names" :key="index">{{ name }}</li>
          </ul>
          <p class="details-value" :class="{ 'details-value--total': ornament.id === 'total' }">
            {{ ornament.value }}
          </p>
          <p v-if="ornament.caption" class="details-caption">{{ ornament.caption }}</p>
        </div>
        <div class="details-pane details-pane--gift" :aria-hidden="activeDetailsId !== giftDetailsId">
          <gift-boosty-callout />
        </div>
        <div class="details-pane" :aria-hidden="!!activeDetailsId">
          <p class="details-hint">Нажми на шар или подарок, чтобы поздравить коалу с Новым годом!</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.christmas-tree {
  --paper: #fff3d8;
  --foil: #f0ca88;
  --soft: #d3ddc8;
  --frame-border: #bda36d70;
  --stage-center: #416d54;
  --stage-edge: #173b32;
  --stage-base: #102b27;
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: auto minmax(0, 1fr);
  column-gap: .3rem;
  align-items: start;
  height: var(--season-strip-height);
  border: 1px solid var(--frame-border);
  border-radius: 1rem;
  background:
    radial-gradient(ellipse at 75% 47%, var(--stage-center), transparent 68%),
    linear-gradient(135deg, var(--stage-edge), var(--stage-base) 78%);
  box-shadow: 0 8px 18px #172e2333, inset 0 0 0 3px #142b263d;
  color: var(--paper);
}

:global(.dark) .christmas-tree {
  --stage-center: #345b46;
  --stage-edge: #14332c;
  --stage-base: #0c2020;
  --frame-border: #d7b87a62;
  box-shadow: 0 8px 20px #0005, inset 0 0 0 3px #0e231e7a;
}

.christmas-tree::before {
  position: absolute;
  inset: .35rem;
  border: 1px solid #e6cc921d;
  border-radius: .74rem;
  pointer-events: none;
  content: '';
}

.masthead {
  padding: .7rem 0 0 .76rem;
  min-width: 0;
}

.edition {
  color: var(--soft);
  font-size: .59rem;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
  white-space: nowrap;
}

.edition span,
.heading span {
  color: var(--foil);
}

.heading {
  color: var(--paper);
  font-size: clamp(1.7rem, 8.5vw, 2.45rem);
  font-weight: 700;
  line-height: .96;
}

.scene {
  position: relative;
  grid-area: 1 / 2 / span 2;
  align-self: center;
  width: min(45vw, calc((var(--season-strip-height) - .25rem) * 320 / 390));
  aspect-ratio: 320 / 390;
}

.scene::before {
  position: absolute;
  inset: auto 3% 3%;
  height: 12%;
  background: radial-gradient(ellipse at center, #b8d4b578, #90b8a337 52%, transparent 72%);
  pointer-events: none;
  content: '';
}

.illustration {
  position: absolute;
  pointer-events: none;
}

.tree-art {
  inset: 0;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 6px 6px #081f1880);
}

.koala-art {
  bottom: 5.5%;
  left: 3.5%;
  width: 45%;
  height: auto;
  filter: drop-shadow(0 3px 4px #081f18b3);
}

.details-frame {
  display: flex;
  flex-direction: column;
  align-self: start;
  max-height: calc(100% - .75rem);
  margin: .35rem 0 .4rem .65rem;
  border: 1px solid #ddc49240;
  border-radius: .48rem;
  background: #0c231fa8;
}

.details {
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  min-height: 0;
}

.details-pane {
  /* The panes share one grid cell so the tallest description sets the height. */
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  justify-content: safe center;
  min-height: 0;
  padding: .3rem .44rem;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: #ba9a66 #0c231f;
  overflow-wrap: anywhere;
}

.details-pane[aria-hidden='true'] {
  visibility: hidden;
}

.details-pane:focus-visible {
  outline: 1px solid var(--foil);
  outline-offset: -2px;
}

.details-pane--gift {
  text-align: center;
}

.details-label {
  color: var(--foil);
  font-size: .66rem;
  font-weight: 700;
  line-height: 1.15;
}

.details-dot {
  display: inline-block;
  width: .45rem;
  height: .45rem;
  margin-right: .18rem;
  border-radius: 50%;
}

.details-dot--gold { background: #f3cb7e; }
.details-dot--red { background: #e77e72; }
.details-dot--blue { background: #92d2dc; }

.details-names,
.details-value {
  margin: .12rem 0;
  font-size: .8rem;
  font-weight: 700;
  line-height: 1.18;
}

.details-names + .details-value,
.details-caption,
.details-hint {
  color: var(--soft);
  font-size: .68rem;
  line-height: 1.25;
}

.details-value--total {
  color: var(--paper);
  font-family: var(--font-amatic);
  font-size: 1.55rem;
  line-height: 1;
}

.details-hint {
  color: var(--paper);
  line-height: 1.42;
}

@media (min-width: 72rem) and (min-height: 40rem) {
  .christmas-tree {
    display: flex;
    height: auto;
    flex-direction: column;
    align-items: stretch;
    background:
      radial-gradient(ellipse at 49% 46%, var(--stage-center), transparent 68%),
      linear-gradient(150deg, var(--stage-edge), var(--stage-base) 78%);
  }

  .masthead {
    padding: 1rem 1rem 0;
    text-align: center;
  }

  .edition {
    font-size: .64rem;
    letter-spacing: .19em;
  }

  .heading {
    margin-top: .16rem;
    font-size: 3.05rem;
  }

  .scene {
    width: min(calc(100% - 1rem), calc((100svh - 22rem) * 320 / 390));
    margin: .08rem auto -.12rem;
  }

  .details-frame {
    align-self: stretch;
    max-height: 6rem;
    margin: 0 .85rem .85rem;
  }

  .details-pane {
    padding: .48rem .7rem;
  }

  .details-label {
    font-size: .71rem;
  }

  .details-names,
  .details-value {
    font-size: .91rem;
  }

  .details-names + .details-value,
  .details-caption,
  .details-hint {
    font-size: .75rem;
  }

  .details-value--total {
    font-size: 2rem;
  }
}
</style>
