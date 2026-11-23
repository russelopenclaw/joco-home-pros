import { getCategories, getCities, getTopRatedBusinesses, getRecentBusinesses } from "@/lib/supabase";
import { generatePageSEO } from "@/lib/seo";
import { getCategoryIcon } from "@/lib/emojis";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Star } from "lucide-react";

export const metadata = generatePageSEO({
  title: "Find Trusted Home Services in Johnson County, KS",
  description:
    "Compare the best HVAC, plumbing, roofing, landscaping, and home service professionals in Overland Park, Olathe, Lenexa, Leawood, and across Johnson County, Kansas.",
  path: "",
});

export const revalidate = 3600; // revalidate every hour

const staged = (s: string) => ({ "--d": s }) as CSSProperties;

function Stars({ rating, count }: { rating: number; count?: number | null }) {
  return (
    <span className="flex shrink-0 items-center gap-1.5">
      <span className="flex items-center gap-0.5 text-amber-700" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < Math.round(rating) ? "fill-amber-700" : "text-amber-700/40"}`}
          />
        ))}
      </span>
      <span className="text-[13px] text-gray-600">
        {rating}
        {count ? ` (${count})` : ""}
      </span>
    </span>
  );
}

const GUIDES = [
  {
    href: "/guides/best-hvac-overland-park",
    title: "Best HVAC Companies in Overland Park",
    desc: "Top-rated heating and cooling companies compared.",
  },
  {
    href: "/guides/best-plumbers-johnson-county",
    title: "Best Plumbers in Johnson County",
    desc: "Trusted plumbing services across all of JoCo.",
  },
  {
    href: "/guides/best-roofing-olathe",
    title: "Best Roofing Companies in Olathe",
    desc: "Top roofers for repair and replacement.",
  },
  {
    href: "/guides/best-electricians-overland-park",
    title: "Best Electricians in Overland Park",
    desc: "Licensed electrical contractors you can trust.",
  },
  {
    href: "/guides/best-tree-service-johnson-county",
    title: "Best Tree Service in Johnson County",
    desc: "Tree removal, trimming, and stump grinding.",
  },
];

export default async function HomePage() {
  const categories = await getCategories();
  const cities = await getCities();
  const topRated = await getTopRatedBusinesses(8);
  const recentRaw = await getRecentBusinesses(16);
  // Prefer links not already on the page (Top Rated links 8 businesses;
  // the recent module exists to expose NEW deep URLs to the crawl queue).
  const topSlugs = new Set(topRated.map((b: any) => b.slug));
  const recent = recentRaw.filter((b: any) => !topSlugs.has(b.slug)).slice(0, 8);

  const [featured, ...restTop] = topRated;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "JoCo Home Pros",
          "url": "https://www.jocohomepros.com",
          "description": "Find trusted home service professionals in Johnson County, Kansas. Compare HVAC, plumbing, roofing, landscaping, and more.",
          "areaServed": {
            "@type": "Place",
            "name": "Johnson County, Kansas",
          },
        }) }}
      />

      {/* Hero: the trades at work, photo + neutral scrim, one primary action */}
      <section className="relative overflow-hidden bg-blue-950 text-white">
        <img
          src="/images/joco/hero-roofers.jpg"
          alt="Roofers replacing the shingles on a home"
          className="hero-zoom absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "rgba(9, 18, 40, 0.68)" }}
        />
        <div className="joco-container relative py-20 md:py-28">
          <h1
            data-animate
            className="max-w-2xl font-bold tracking-[-0.02em]"
            style={{ fontSize: "clamp(2rem, 6vw, 3.6rem)", lineHeight: 1.08 }}
          >
            Trusted home services in Johnson County
          </h1>
          <p data-animate style={staged("0.08s")} className="mt-4 max-w-xl text-lg text-blue-100">
            Compare HVAC, plumbing, roofing, and landscaping professionals
            across Johnson County, Kansas.
          </p>
          <div data-animate style={staged("0.16s")} className="mt-8 flex flex-wrap gap-3">
            <a
              href="/categories"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-900 transition hover:bg-blue-100 active:translate-y-px"
            >
              Browse services
            </a>
            <a
              href="/cities"
              className="rounded-lg bg-blue-950/40 px-6 py-3 font-semibold text-white transition hover:bg-blue-900 active:translate-y-px"
            >
              Browse by city
            </a>
          </div>
        </div>
      </section>

      {/* Top Rated — featured panel + compact list (direct links for crawlability) */}
      <section className="bg-white py-14 md:py-16">
        <div className="joco-container">
          <h2 data-animate className="text-2xl md:text-3xl font-bold">
            Top Rated in Johnson County
          </h2>
          <div className="mt-8 grid grid-cols-1 items-start gap-8 md:grid-cols-5">
            {featured && (
              <a
                data-animate
                href={`/business/${featured.slug}`}
                className="block rounded-2xl bg-blue-50 p-7 transition hover:bg-blue-100/70 hover:-translate-y-0.5 active:translate-y-px md:col-span-2"
              >
                <p className="text-sm font-semibold text-blue-700">
                  {featured.category?.name}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-gray-900">
                  {featured.name}
                </h3>
                {featured.rating && (
                  <div className="mt-3">
                    <Stars rating={featured.rating} count={featured.review_count} />
                  </div>
                )}
                <p className="mt-4 text-base text-gray-700">
                  One of the highest-rated businesses on the site right now.
                </p>
              </a>
            )}
            <div className="md:col-span-3">
              {restTop.map((biz: any, i: number) => (
                <a
                  key={biz.id}
                  data-animate
                  style={staged(`${Math.min(i * 0.05, 0.25)}s`)}
                  href={`/business/${biz.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-lg py-3 transition hover:bg-gray-100 active:translate-y-px"
                >
                  <span className="min-w-0">
                    <h3 className="truncate font-semibold text-gray-900 transition group-hover:text-blue-700">
                      {biz.name}
                    </h3>
                    <span className="text-base text-gray-600">
                      {biz.category?.name}
                    </span>
                  </span>
                  {biz.rating && (
                    <Stars rating={biz.rating} count={biz.review_count} />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent — rotating deep-links from the latest pipeline batch. The
          homepage is Google's only reliably-crawled URL; this section feeds
          newer business pages into the crawl queue each revalidation. */}
      {recent.length > 0 && (
        <section className="py-14 md:py-16">
          <div className="joco-container">
            <h2 data-animate className="text-2xl md:text-3xl font-bold">
              New &amp; Recently Updated
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {recent.map((biz: any, i: number) => (
                <a
                  key={biz.id}
                  data-animate
                  style={staged(`${Math.min(i * 0.05, 0.25)}s`)}
                  href={`/business/${biz.slug}`}
                  className="group flex items-center justify-between gap-3 py-3"
                >
                  <span className="min-w-0">
                    <h3 className="truncate font-semibold text-gray-900 transition group-hover:text-blue-700">
                      {biz.name}
                    </h3>
                    <span className="text-base text-gray-600">
                      {biz.category?.name}
                    </span>
                  </span>
                  {biz.updated_at && (
                    <time
                      className="shrink-0 text-sm text-gray-500"
                      dateTime={new Date(biz.updated_at).toISOString()}
                    >
                      {new Date(biz.updated_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                  )}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories — flat tiles on a tone step, one icon language */}
      <section className="bg-white py-14 md:py-16">
        <div className="joco-container">
          <h2 data-animate className="text-2xl md:text-3xl font-bold">
            Browse by Service
          </h2>
          <div
            data-animate
            style={staged("0.06s")}
            className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-base"
          >
            {categories.map((cat: any, i: number) => (
              <a
                key={cat.slug}
                data-animate
                style={staged(`${Math.min(0.06 + i * 0.03, 0.4)}s`)}
                href={`/${cat.slug}`}
                className="flex items-center gap-2 font-semibold text-blue-700 transition hover:text-blue-900 active:translate-y-px"
              >
                <span className="shrink-0">{getCategoryIcon(cat.slug)}</span>
                <h3 className="font-semibold">{cat.name}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Roof shingles, cropped to texture: the pause between sections */}
      <section aria-hidden="true" className="relative h-40 overflow-hidden md:h-56">
        <img
          data-animate
          src="/images/joco/roof-shingles.jpg"
          alt=""
          className="h-full w-full object-cover"
          style={{ objectPosition: "center 88%" }}
        />
      </section>

      {/* Cities — real place, local links */}
      <section className="py-14 md:py-16">
        <div className="joco-container grid grid-cols-1 items-center gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 data-animate className="text-2xl md:text-3xl font-bold">
              Browse by City
            </h2>
            <p data-animate style={staged("0.06s")} className="mt-2 text-base text-gray-700">
              Local pages for every city we cover in Johnson County.
            </p>
            <div
              data-animate
              style={staged("0.12s")}
              className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-medium text-blue-700"
            >
              {cities.map((city: any) => (
                <a
                  key={city.slug}
                  href={`/${city.slug}`}
                  className="underline-offset-2 transition hover:text-blue-900 hover:underline"
                >
                  {city.name}
                </a>
              ))}
            </div>
          </div>
          <figure>
            <img
              data-animate
              src="/images/joco/franklin-park-prairie-village.jpg"
              alt="Franklin Park in Prairie Village, Kansas"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <figcaption data-animate style={staged("0.1s")} className="mt-2 text-sm text-gray-500">
              Franklin Park, Prairie Village, Kansas
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Guides — pillar content as a plain list */}
      <section className="bg-white py-14 md:py-16">
        <div className="joco-container">
          <h2 data-animate className="text-2xl md:text-3xl font-bold">
            Local Service Guides
          </h2>
          <p data-animate style={staged("0.06s")} className="mt-2 text-base text-gray-600">
            In-depth guides to help you find the right pro for your project.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {GUIDES.map((g, i) => (
              <a
                key={g.href}
                data-animate
                style={staged(`${Math.min(i * 0.05, 0.2)}s`)}
                href={g.href}
                className="group flex items-start justify-between gap-4 py-4"
              >
                <span className="min-w-0">
                  <span className="block font-semibold text-gray-900 transition group-hover:text-blue-700">
                    {g.title}
                  </span>
                  <span className="mt-0.5 block text-base text-gray-700">{g.desc}</span>
                </span>
                <span
                  className="mt-1 shrink-0 text-blue-700 transition group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  &rarr;
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Trust — the homes the directory serves, stated plainly */}
      <section className="py-14 md:py-16">
        <div className="joco-container grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <figure className="order-2 md:order-1">
            <img
              data-animate
              src="/images/joco/craftsman-home.jpg"
              alt="A well-kept crafts-style home with a full front porch"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <figcaption data-animate style={staged("0.08s")} className="mt-2 text-sm text-gray-500">
              Every kind of home, from first-time buys to historic houses
            </figcaption>
          </figure>
          <div className="order-1 md:order-2">
            <h2 data-animate className="text-2xl md:text-3xl font-bold">
              Built for Johnson County
            </h2>
            <div data-animate style={staged("0.08s")} className="mt-5">
              <h3 className="font-semibold">Verified Local Businesses</h3>
              <p className="mt-1 text-base text-gray-700">
                Real businesses serving Johnson County. No national call
                centers.
              </p>
            </div>
            <div data-animate style={staged("0.14s")} className="mt-5">
              <h3 className="font-semibold">Ratings &amp; Reviews</h3>
              <p className="mt-1 text-base text-gray-700">
                See what your neighbors say. Aggregated ratings from multiple
                sources.
              </p>
            </div>
            <div data-animate style={staged("0.2s")} className="mt-5">
              <h3 className="font-semibold">Exclusively JoCo</h3>
              <p className="mt-1 text-base text-gray-700">
                From Overland Park to De Soto, every listing is local.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
