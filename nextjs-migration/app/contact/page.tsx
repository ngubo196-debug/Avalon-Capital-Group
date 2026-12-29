import type { Metadata } from 'next';
import ContactContent from './ContactContent';

export const metadata: Metadata = {
  title: 'Contact Avalon Capital Group | ADA and Vantara | Pietermaritzburg',
  description: 'Contact Avalon Capital Group in Pietermaritzburg by WhatsApp, phone or email. ADA for ads, websites and business systems. Vantara for help buying a vehicle.',
  alternates: { canonical: 'https://www.avaloncapitalgroup.co.za/contact' },
};

export default function ContactPage() {
  return <ContactContent />;
}
