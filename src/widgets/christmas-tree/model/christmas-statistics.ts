import { computed } from 'vue'
import { useStatistics } from '@/widgets/statistics'
import hailMaryArtwork from '@/widgets/christmas-tree/assets/hailmary.png'
import interstellarArtwork from '@/widgets/christmas-tree/assets/interstellar.jpg'
import munchhausenArtwork from '@/widgets/christmas-tree/assets/munchhausen.png'
import {
  orderPositions,
  ratingPositions,
  recapYear,
  totalPosition,
} from '@/widgets/christmas-tree/config/christmas-tree.config'

type OrnamentPosition = { x: number; y: number }
type OrnamentColor = 'gold' | 'red' | 'blue'

export type TreeOrnamentData = {
  id: string
  position: OrnamentPosition
  color: OrnamentColor
  label: string
  value: string
  caption?: string
  names?: string[]
  artwork?: string
  initial?: string
}

type RankedEntry = { name: string; score: number; artwork?: string; initial?: string }

const numberFormat = new Intl.NumberFormat('ru-RU')
const ratingFormat = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 1 })
const movieArtwork = new Map([
  ['Интерстеллар', interstellarArtwork],
  ['Проект "Конец света"', hailMaryArtwork],
  ['Тот самый Мюнхгаузен', munchhausenArtwork],
])
const avatarFiles = import.meta.glob<string>(
  '@/widgets/christmas-tree/assets/users/*.{avif,jpeg,jpg,png,webp}',
  { eager: true, import: 'default', query: '?url' },
)
const avatarByNick = new Map(Object.entries(avatarFiles).map(([path, url]) => {
  const nick = path.slice(path.lastIndexOf('/') + 1, path.lastIndexOf('.'))
  return [nick.toLowerCase(), url]
}))

function rankedOrnaments(
  entries: RankedEntry[],
  positions: OrnamentPosition[],
  color: OrnamentColor,
  category: string,
  formatValue: (score: number) => string,
): TreeOrnamentData[] {
  return entries.slice(0, positions.length).map((entry, index) => {
    // Any further ties share the last ornament so everyone at the cutoff is represented.
    const represented = index === positions.length - 1 ? entries.slice(index) : [entry]
    const decoration = represented.find(({ artwork, initial }) => artwork || initial)

    return {
      id: `${color}-${index}`,
      position: positions[index]!,
      color,
      label: category,
      value: formatValue(entry.score),
      names: represented.map(({ name }) => name),
      artwork: decoration?.artwork,
      initial: decoration?.initial,
    }
  })
}

export function useChristmasStatistics() {
  const { totalMovies, topUsers, topMovies } = useStatistics({
    year: recapYear,
    users: orderPositions.length,
    movies: ratingPositions.length,
    includeTies: true,
  })

  return computed<TreeOrnamentData[]>(() => [
    {
      id: 'total',
      position: totalPosition,
      color: 'gold',
      label: 'Посмотрели за год',
      value: numberFormat.format(totalMovies.value),
      caption: `Фильмы в каталоге за ${recapYear} год`,
    },
    ...rankedOrnaments(
      topUsers.value.map(({ nick, count }) => ({
        name: nick,
        score: count,
        artwork: avatarByNick.get(nick.toLowerCase()),
        initial: (nick.match(/\p{L}/u)?.[0] ?? Array.from(nick)[0])?.toUpperCase(),
      })),
      orderPositions,
      'red',
      'Лидеры по заказам',
      (count) => `Заказов: ${numberFormat.format(count)}`,
    ),
    ...rankedOrnaments(
      topMovies.value.slice(0, ratingPositions.length).map(({ title, chat }) => ({
        name: title,
        score: Number(chat),
        artwork: movieArtwork.get(title),
      })),
      ratingPositions,
      'blue',
      'Лучшие по оценке чата',
      (rating) => `${ratingFormat.format(rating)} / 10`,
    ),
  ])
}
