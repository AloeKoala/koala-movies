import { computed, ref } from 'vue'
import { type Movie, movies as data } from '@/entities/movie'

type StatisticsParams = {
  users: number
  movies: number
  year?: number
  includeTies?: boolean
}

export function useStatistics({ users, movies, year, includeTies = false }: StatisticsParams) {
  const catalogue = ref<Movie[]>(data)
  const moviesList = computed(() => {
    if (year === undefined) return catalogue.value
    return catalogue.value.filter((movie) => movie.date?.startsWith(`${year}-`))
  })

  function withLimit<T>(items: T[], limit: number, score: (item: T) => number) {
    const cutoff = items[limit - 1]
    if (!includeTies || cutoff === undefined) return items.slice(0, limit)

    return items.filter((item) => score(item) >= score(cutoff))
  }

  const totalMovies = computed<number>(() => moviesList.value.length)

  const topMovies = computed<Movie[]>(() => {
    const rankedMovies = moviesList.value
      .filter((movie) => Boolean(movie.chat) && !isNaN(Number(movie.chat)))
      .sort((a, b) => Number(b.chat) - Number(a.chat))
    return withLimit(rankedMovies, movies, (movie) => Number(movie.chat))
  })

  const topUsers = computed<{ nick: string; count: number }[]>(() => {
    const nicknameCount: Record<string, number> = {}

    moviesList.value.forEach((movie) => {
      if (!movie.nick) return
      const nicks = movie.nick
        .split('+')
        .map((n) => n.trim())
        .filter(Boolean)
      nicks.forEach((nick) => {
        nicknameCount[nick] = (nicknameCount[nick] || 0) + 1
      })
    })

    const rankedUsers = Object.entries(nicknameCount)
      .sort((a, b) => b[1] - a[1])
      .map(([nick, count]) => ({ nick, count }))
    return withLimit(rankedUsers, users, (user) => user.count)
  })

  return {
    totalMovies,
    topMovies,
    topUsers,
  }
}
