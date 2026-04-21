'use client';

import { Market } from '@/lib/types';
import {
  getHoursVerificationUrl,
  getHoursSourceLabel,
} from '@/lib/helpers/hours-source';

interface MarketProvenanceProps {
  market: Market;
  fetchedAt?: string | null;
  redditMentions?: number;
}

function timeAgo(iso?: string | null): string {
  if (!iso) return '—';
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  return `${days}d ago`;
}

function hostLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

type Row = {
  label: string;
  value: string;
  href?: string;
  note?: string;
};

export default function MarketProvenance({
  market,
  fetchedAt,
  redditMentions = 0,
}: MarketProvenanceProps) {
  const nameQuery = encodeURIComponent(`${market.name} Berlin`);
  const mapsUrl = market.google_place_id
    ? `https://www.google.com/maps/place/?q=place_id:${market.google_place_id}`
    : `https://www.google.com/maps/search/${nameQuery}`;

  const redditUrl = `https://www.reddit.com/search?q=${encodeURIComponent(
    `"${market.name}"`
  )}&sort=new`;

  const hoursVerifyUrl = getHoursVerificationUrl(market);
  const broaderSearchUrl = `https://www.google.com/search?q=${nameQuery}+official`;

  const rows: Row[] = [
    {
      label: 'Hours check',
      value: `${getHoursSourceLabel(market)} · open times`,
      href: hoursVerifyUrl,
      note: 'Confirm hours on the organiser, city listing, or maps — not generated live by this app.',
    },
  ];

  if (market.official_website_url) {
    rows.push({
      label: 'Organiser',
      value: hostLabel(market.official_website_url),
      href: market.official_website_url,
    });
  } else {
    rows.push({
      label: 'Organiser',
      value: 'No site on file — search',
      href: broaderSearchUrl,
      note: 'We did not find a dedicated organiser domain for this listing.',
    });
  }

  if (
    market.info_page_url &&
    market.info_page_url !== market.official_website_url
  ) {
    rows.push({
      label: 'Listing',
      value: hostLabel(market.info_page_url),
      href: market.info_page_url,
      note: 'Authoritative third-party page (e.g. city portal).',
    });
  }

  rows.push({
    label: 'Search',
    value: 'Broader web search',
    href: broaderSearchUrl,
  });

  rows.push(
    {
      label: 'Reddit',
      value:
        redditMentions > 0
          ? `${redditMentions} mention${redditMentions === 1 ? '' : 's'}`
          : 'Search posts',
      href: redditUrl,
    },
    ...(market.instagram_handle
      ? [
          {
            label: 'Instagram',
            value: `@${market.instagram_handle}`,
            href: `https://instagram.com/${market.instagram_handle}`,
          },
        ]
      : []),
    ...(market.instagram_hashtag
      ? [
          {
            label: 'Hashtag',
            value: market.instagram_hashtag,
            href: `https://instagram.com/explore/tags/${market.instagram_hashtag.replace(
              /^#/,
              ''
            )}`,
          },
        ]
      : []),
    {
      label: 'Maps',
      value: market.google_place_id
        ? `Place · ${market.google_place_id.slice(0, 12)}…`
        : `${market.latitude.toFixed(4)}, ${market.longitude.toFixed(4)}`,
      href: mapsUrl,
    },
    {
      label: 'Data sync',
      value: timeAgo(fetchedAt ?? market.last_verified_timestamp),
      note: fetchedAt
        ? new Date(fetchedAt).toLocaleString('en-GB', {
            timeZone: 'Europe/Berlin',
          })
        : undefined,
    }
  );

  return (
    <section
      aria-label="Sources and provenance"
      className="border border-border bg-card/40 p-5"
    >
      <header className="flex items-center gap-3 mb-4">
        <div className="h-px flex-1 bg-border" />
        <h2 className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
          Sources &amp; Provenance
        </h2>
        <div className="h-px flex-1 bg-border" />
      </header>

      <dl className="divide-y divide-border/60">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[90px_1fr] gap-3 py-2 items-baseline"
          >
            <dt className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              {row.label}
            </dt>
            <dd
              className="text-sm text-foreground truncate"
              title={row.note ?? row.value}
            >
              {!row.href ? (
                <span className="text-muted-foreground">{row.value}</span>
              ) : (
                <a
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent underline-offset-4 hover:underline transition-colors"
                >
                  {row.value}
                  <span className="text-accent/70 ml-1.5 text-xs">↗</span>
                </a>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-[10px] font-mono text-muted-foreground/70 leading-relaxed">
        The status badge compares this page&apos;s stored hours to the current
        time in Berlin. It does not call Google or the organiser in real time.
      </p>
    </section>
  );
}
