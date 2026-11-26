import { FeaturedProperties } from '@/components/blocks/featured-properties'
import { HeroBanner } from '@/components/blocks/hero-banner'
import { HowItWorks } from '@/components/blocks/how-it-works'
import { Manifesto } from '@/components/blocks/manifesto'
import { VisionMission } from '@/components/blocks/vision-mission'
import { ThemeScript } from '@/components/theme/theme-script'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { ThemeProvider } from '@/providers/theme-provider'

export default function Page() {
  return (
    <ThemeProvider>
      {/* Applies the stored theme before first paint — must stay above the scope. */}
      <ThemeScript />

      {/* `data-theme-scope` is what limits the light palette to this page. */}
      <div data-theme-scope="" className="min-h-screen bg-surface-base text-content-primary">
        <HeroBanner />
        <FeaturedProperties />
        <HowItWorks />
        <Manifesto />
        <VisionMission />
        <ThemeToggle />
      </div>
    </ThemeProvider>
  )
}
