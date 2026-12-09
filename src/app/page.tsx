import { ChapterMenu } from '@/features/home/chapters/ChapterMenu'
import { ArchiveFooter } from '@/features/home/sections/ArchiveFooter'
import { ContactLinks } from '@/features/home/sections/ContactLinks'
import { HeroSection } from '@/features/home/sections/HeroSection'
import { NowSection } from '@/features/home/sections/NowSection'
import { PersonalBlog } from '@/features/home/sections/PersonalBlog'
import { PersonalNoteSection } from '@/features/home/sections/PersonalNoteSection'
import { Playground } from '@/features/home/sections/Playground'
import { HikingJourney } from '@/features/home/visuals/HikingJourney'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <PersonalBlog />
      <ChapterMenu />
      <Playground />
      <NowSection />
      <ContactLinks />
      <PersonalNoteSection />
      <HikingJourney />
      <ArchiveFooter />
    </main>
  )
}
