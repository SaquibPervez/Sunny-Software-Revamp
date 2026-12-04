import { LegalDocument } from '@/components/legal/LegalDocument';
import { termsData } from '@/data/legal';
import { siteConfig } from '@/data/site';

export const metadata = {
  title: `Terms & Conditions — ${siteConfig.name}`,
  description: termsData.description,
};

export default function TermsAndConditionsPage() {
  return <LegalDocument data={termsData} />;
}
