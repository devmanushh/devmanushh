import { ThemedChapterPage } from '@/features/chapters/ThemedChapterPage'
import { themedChapters } from '@/data/themed-chapters'

export default function TravelPage() {
  return <ThemedChapterPage chapter={themedChapters.travel} />
}
