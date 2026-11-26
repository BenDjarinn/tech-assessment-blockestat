import { FeaturedProperties } from '@/components/blocks/featured-properties'
import { HeroBanner } from '@/components/blocks/hero-banner'
import { HowItWorks } from '@/components/blocks/how-it-works'
import { Manifesto } from '@/components/blocks/manifesto'
import { VisionMission } from '@/components/blocks/vision-mission'

/**
 * `data-theme-scope` is what limits the light palette to this page; the theme
 * itself is applied by the ThemeScript the navbar renders on this route.
 */
export default function Page() {
  return (
    <div data-theme-scope="" className="min-h-screen bg-surface-base text-content-primary">
      <HeroBanner />
      <FeaturedProperties />
      <HowItWorks />
      <Manifesto />
      <VisionMission />
    </div>
  )
}
