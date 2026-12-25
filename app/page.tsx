import type { Metadata } from 'next';
import { businessTitle, businessDescription, businessHome, businessCss } from '@/lib/business-moment';
export const metadata: Metadata = { title: { absolute: businessTitle }, description: businessDescription, alternates: { canonical: '/' }, openGraph: {title: businessTitle, description: businessDescription, type:'website', images: ['/company-billboard-example.webp']}, twitter: {card:'summary_large_image', title:businessTitle, description:businessDescription} };
export default function Home(){ return <><style dangerouslySetInnerHTML={{__html:businessCss}}/><div dangerouslySetInnerHTML={{__html:businessHome}}/></>; }
