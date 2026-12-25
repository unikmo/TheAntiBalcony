import type { Metadata } from 'next';
import { legalBody, businessCss, businessLegal } from '@/lib/business-moment';
export const metadata: Metadata = { title: businessLegal['/imprint'].title, alternates: { canonical: '/imprint' } };
export default function LegalPage(){ return <><style dangerouslySetInnerHTML={{__html:businessCss}}/><div dangerouslySetInnerHTML={{__html:legalBody('/imprint')}}/></>; }
