<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { type Movie, movies as data } from '@/entities/movie'
import { MoviesFilter } from '@/features/movie'
import { MovieList } from '@/widgets/movie-list'
import { DashboardWidget } from '@/widgets/dashboard'
import { ChristmasTree } from '@/widgets/christmas-tree'

const movies = ref<Movie[]>(data)
const filterValue = ref<string>('')
const filteredMovies = ref<Movie[]>(movies.value)

const statisticsRef = ref<{ root: HTMLElement | null } | null>(null)
const isIntersecting = ref<boolean>(false)

let observer: IntersectionObserver | null = null

onMounted(() => {
    observer = new IntersectionObserver(
        ([entry]) => {
            isIntersecting.value = !entry.isIntersecting
        },
        {
            root: null,
            threshold: 0,
        },
    )
    observer.observe(statisticsRef.value?.root!)
})

onBeforeUnmount(() => {
    if (observer && statisticsRef.value?.root) {
        observer.unobserve(statisticsRef.value?.root!)
    }
})
</script>

<template>
    <u-container class="home-grid p-4 flex-grow">
        <christmas-tree class="home-tree" />

        <div class="home-catalog min-w-0">
            <dashboard-widget class="mb-18" ref="statisticsRef" />

            <div class="home-filter flex items-center gap-2 mb-6 sticky z-1">
                <movies-filter
                    v-model="filterValue"
                    v-model:filteredMovies="filteredMovies"
                    :movies="movies"
                    :is-intersecting="isIntersecting"
                />
            </div>

            <movie-list :movies="filteredMovies" :filter-value="filterValue" />
        </div>
    </u-container>
</template>

<style scoped>
.home-grid {
    --season-strip-height: clamp(9.5rem, 27svh, 12.5rem);
}

.home-tree {
    position: sticky;
    top: .5rem;
    z-index: 2;
    margin-bottom: 1rem;
}

.home-filter {
    top: calc(var(--season-strip-height) + 1.625rem);
}

@media (min-width: 72rem) and (min-height: 40rem) {
    .home-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(17rem, 20rem);
        column-gap: 1.5rem;
    }

    .home-tree {
        grid-area: 1 / 2;
        align-self: start;
        margin-bottom: 0;
    }

    .home-catalog {
        grid-area: 1 / 1;
    }

    .home-filter {
        top: .5rem;
    }
}
</style>
