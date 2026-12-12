import { computed } from 'vue'
import { useLocalStorage } from '@vueuse/core'
import { movies, type Movie } from '@/entities/movie'
import { recapYear } from '@/widgets/christmas-tree/config/christmas-tree.config'

function movieKey({ title, year }: Movie) {
  return JSON.stringify([title, year])
}

export function useMovieGift() {
  const savedKey = useLocalStorage(`koala-movies:gift:${recapYear + 1}`, '', { flush: 'sync' })
  const movie = computed(() => movies.find((entry) => movieKey(entry) === savedKey.value))

  function unwrap() {
    if (movie.value || !movies.length) return

    const pick = movies[Math.floor(Math.random() * movies.length)]!
    savedKey.value = movieKey(pick)
  }

  return { movie, unwrap }
}
