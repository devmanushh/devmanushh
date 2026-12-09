import { ThemedChapterPage } from '@/features/chapters/ThemedChapterPage'
import { themedChapters } from '@/data/themed-chapters'

export default function PlaygroundPage() {
  return <ThemedChapterPage chapter={themedChapters.playground} />
}
