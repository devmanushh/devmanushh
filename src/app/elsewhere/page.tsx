import { ThemedChapterPage } from '@/features/chapters/ThemedChapterPage'
import { themedChapters } from '@/data/themed-chapters'

export default function ElsewherePage() {
  return <ThemedChapterPage chapter={themedChapters.elsewhere} />
}
