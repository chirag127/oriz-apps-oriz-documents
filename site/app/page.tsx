import { FileTextIcon, ReceiptIcon, UserRoundIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLdScripts } from '@/components/shell/JsonLdScripts';
import { buildPageMetadata, SITE } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: SITE.name,
  description:
    'Free document tools that run in your browser: 19 PDF tools, a GST invoice generator and an ATS-friendly resume builder. No upload, no sign-up.',
  pathname: '/',
});

const APPS = [
  {
    href: '/pdf/',
    name: 'PDF tools',
    text: 'Merge, split, sign, fill forms, redact, number, watermark, OCR, summarize and protect PDFs.',
    Icon: FileTextIcon,
  },
  {
    href: '/invoice/',
    name: 'Invoice generator',
    text: 'GST invoices with GSTIN check, HSN/SAC lookup, UPI QR and print to PDF.',
    Icon: ReceiptIcon,
  },
  {
    href: '/resume/',
    name: 'Resume builder',
    text: 'ATS-clean resume with live preview, ATS keyword match and a cover letter draft.',
    Icon: UserRoundIcon,
  },
] as const;

export default function HomePage() {
  return (
    <>
      <JsonLdScripts
        items={[
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Oriz document apps',
            itemListElement: APPS.map((app, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: app.name,
              url: new URL(app.href, SITE.url).href,
            })),
          },
        ]}
      />
      <section className="space-y-4 py-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Free document tools in your browser</h1>
        <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Work with PDFs, invoices and resumes without uploading anything. No sign-up, no watermark.
        </p>
      </section>
      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        {APPS.map(({ href, name, text, Icon }) => (
          <li key={href} className="min-w-0">
            <Link
              href={href}
              className="flex h-full min-w-0 flex-col gap-3 rounded-md border bg-card p-5 break-words transition-colors hover:bg-muted focus-visible:bg-muted motion-reduce:transition-none"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-md bg-muted">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold">{name}</span>
              <span className="text-sm text-muted-foreground">{text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
