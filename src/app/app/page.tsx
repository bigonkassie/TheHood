import type { Metadata } from 'next'
import AppWrapper from '@/components/AppWrapper'

export const metadata: Metadata = {
  title: 'NABORHOOD App — Your Content Neighborhood',
  description:
    'Analyze any creator handle. Map your content neighborhood. Run a Drop Test. See your Hood Map. Get your Strategy Brief.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function AppPage() {
  return <AppWrapper />
}
