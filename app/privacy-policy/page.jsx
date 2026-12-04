import { LegalDocument } from '@/components/legal/LegalDocument';
import { privacyPolicyData } from '@/data/legal';
import { siteConfig } from '@/data/site';

export const metadata = {
  title: `Privacy Policy — ${siteConfig.name}`,
  description: privacyPolicyData.description,
};

export default function PrivacyPolicyPage() {
  return <LegalDocument data={privacyPolicyData} />;
}
