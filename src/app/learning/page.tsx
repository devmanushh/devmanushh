import { ThemedChapterPage } from '@/features/chapters/ThemedChapterPage'
import { themedChapters } from '@/data/themed-chapters'

export default function LearningPage() {
  return <ThemedChapterPage chapter={themedChapters.learning} />
}
