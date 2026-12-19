import { ActivityShelf } from '../components/home/ActivityShelf'
import { Beats } from '../components/home/Beats'
import { ContactBand } from '../components/home/ContactBand'
import { Grownups } from '../components/home/Grownups'
import { Hero } from '../components/home/Hero'
import { Journey } from '../components/home/Journey'
import { LatestEpisode } from '../components/home/LatestEpisode'
import { MeetTuni } from '../components/home/MeetTuni'
import { Personality } from '../components/home/Personality'
import { PlacesMarquee } from '../components/home/PlacesMarquee'
import { latestEpisode } from '../episodes'
import { usePageTitle } from '../lib/usePageTitle'

/** finetuned's world: the brand first, then the latest episode, Tuni, the seasons and the activities. */
export default function Home() {
  usePageTitle()
  const latest = latestEpisode()
  return (
    <>
      <Hero />
      <PlacesMarquee />
      <Beats />
      {latest && <LatestEpisode episode={latest} />}
      <Personality />
      <MeetTuni />
      <Journey />
      <ActivityShelf />
      <Grownups />
      <ContactBand />
    </>
  )
}
