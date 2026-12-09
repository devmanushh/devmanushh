import { ThemedChapterPage } from '@/features/chapters/ThemedChapterPage'
import { themedChapters } from '@/data/themed-chapters'

export default function LensPage() {
  return <ThemedChapterPage chapter={themedChapters.lens} />
}
