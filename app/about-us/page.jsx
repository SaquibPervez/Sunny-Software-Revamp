import { AboutExperience } from '@/components/about/AboutExperience';
import { aboutPageData } from '@/data/about';
import { siteConfig } from '@/data/site';

export const metadata = {
  title: `${aboutPageData.meta.title} — ${siteConfig.name}`,
  description: aboutPageData.meta.description,
};

export default function AboutUsPage() {
  return <AboutExperience />;
}
