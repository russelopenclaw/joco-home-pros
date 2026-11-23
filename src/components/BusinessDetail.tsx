"use client";

import { Globe, Map, MapPin, Phone, Star } from "lucide-react";
import type { ServiceArea } from "@/lib/supabase";

function StarRating({ rating }: { rating: number | null }) {
  if (!rating) return null;
  return (
    <span className="flex items-center gap-0.5 text-amber-700" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < Math.round(rating) ? "fill-amber-700" : "text-amber-700/40"}`}
        />
      ))}
      <span className="ml-1 text-sm text-gray-600">{rating.toFixed(1)}</span>
    </span>
  );
}

function HoursDisplay({ hours }: { hours: string[] | string | null }) {
  if (!hours) return null;
  const parsed: string[] = typeof hours === "string"
    ? (() => { try { return JSON.parse(hours); } catch { return [hours]; } })()
    : hours;
  if (!Array.isArray(parsed) || parsed.length === 0) return null;
  return (
    <div className="mt-4">
      <h3 className="font-semibold text-gray-800 mb-2">Hours</h3>
      <div className="text-sm text-gray-600 space-y-1">
        {parsed.map((line, i) => (
          <div key={i} className="flex justify-between max-w-xs sm:max-w-sm">
            <span className="font-medium">{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ServiceAreas({ areas }: { areas: ServiceArea[] }) {
  if (!areas || areas.length === 0) return null;

  // Group by category
  const byCategory = areas.reduce((acc, area) => {
    const key = area.category.name;
    if (!acc[key]) acc[key] = [];
    acc[key].push(area);
    return acc;
  }, {} as Record<string, ServiceArea[]>);

  return (
    <div className="mt-6">
      <h3 className="font-semibold text-gray-800 mb-2">Service Areas</h3>
      {Object.entries(byCategory).map(([catName, catAreas]) => (
        <div key={catName} className="mb-3">
          <span className="text-sm font-medium text-gray-700">{catName}: </span>
          <div className="inline-flex flex-wrap gap-1.5 mt-0.5">
            {catAreas.map((area) => (
              <a
                key={`${area.category.slug}-${area.city.slug}`}
                href={`/${area.category.slug}/${area.city.slug}`}
                className="bg-green-50 text-green-700 text-sm font-medium px-2.5 py-0.5 rounded hover:bg-green-100 transition"
              >
                {area.city.name}
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function BusinessDetail({ business, category, city, serviceAreas, related, cities }: {
  business: any;
  category: any;
  city: any;
  serviceAreas: ServiceArea[];
  related: any[];
  cities: any[];
}) {
  const catSlug = category?.slug || "";
  const citySlug = city?.slug || "";
  const catName = category?.name || "Home Services";
  const cityName = city?.name || "Johnson County";

  return (
    <>
      {/* Breadcrumb */}
      <section className="bg-gray-100 py-3 px-4 sm:py-3">
        <div className="max-w-5xl mx-auto text-sm text-gray-500 truncate">
          <a href="/" className="hover:text-blue-700">Home</a> ›{" "}
          <a href={`/${catSlug}`} className="hover:text-blue-700">{catName}</a> ›{" "}
          <a href={`/${catSlug}/${citySlug}`} className="hover:text-blue-700">{cityName}</a> ›{" "}
          <span className="text-gray-800">{business.name}</span>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-5xl mx-auto py-6 sm:py-8 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Left: Main info */}
          <div className="md:col-span-2">
            {/* Business photo — only render for trusted hosts (Supabase Storage).
                Legacy Google Places resource paths aren't fetchable URLs (404
                site-wide; caught by the 2026-09-23 data audit). Pages render
                clean no-image layout until the refresh script backfills them. */}
            {business.image_url && business.image_url.includes("/storage/v1/object/public/business-photos/") && (
              <div className="mb-4 rounded-lg overflow-hidden bg-gray-100">
                <img
                  src={business.image_url}
                  alt={business.name}
                  className="w-full h-48 sm:h-64 object-cover"
                  loading="lazy"
                />
              </div>
            )}
            {/* Business name + rating */}
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{business.name}</h1>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <StarRating rating={business.rating} />
              {business.review_count > 0 && (
                <span className="text-gray-500 text-sm">({business.review_count} reviews)</span>
              )}
              {business.google_rating && business.google_rating !== business.rating && (
                <span className="text-gray-400 text-sm">Google: {business.google_rating}</span>
              )}
            </div>

            {/* Description — only if real content */}
            {business.description && business.description.trim() && (
              <p className="mt-4 text-gray-700 leading-relaxed">{business.description}</p>
            )}

            {/* Contact info */}
            <div className="mt-6 space-y-3">
              {business.phone && (
                <div className="flex items-center gap-3">
                  <span className="text-blue-700"><Phone className="h-5 w-5" strokeWidth={2} aria-hidden="true" /></span>
                  <a href={`tel:${business.phone}`} className="text-blue-700 text-lg font-semibold hover:underline">
                    {business.phone}
                  </a>
                </div>
              )}
              {business.website && (
                <div className="flex items-center gap-3">
                  <span className="text-blue-700"><Globe className="h-5 w-5" strokeWidth={2} aria-hidden="true" /></span>
                  <a href={business.website} target="_blank" rel="noopener noreferrer"
                    className="text-blue-700 hover:underline break-all text-sm sm:text-base">
                    {business.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </a>
                </div>
              )}
              {business.address && (
                <div className="flex items-center gap-3">
                  <span className="text-blue-700"><MapPin className="h-5 w-5" strokeWidth={2} aria-hidden="true" /></span>
                  <span className="text-gray-700 text-sm sm:text-base">{business.address}</span>
                </div>
              )}
              {business.google_maps_url && (
                <div className="flex items-center gap-3">
                  <span className="text-blue-700"><Map className="h-5 w-5" strokeWidth={2} aria-hidden="true" /></span>
                  <a href={business.google_maps_url} target="_blank" rel="noopener noreferrer"
                    className="text-blue-700 hover:underline">
                    Get Directions on Google Maps
                  </a>
                </div>
              )}
            </div>

            {/* Services */}
            {business.services && business.services.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-gray-800 mb-2">Services</h3>
                <div className="flex flex-wrap gap-2">
                  {business.services.map((s: string) => (
                    <span key={s} className="bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Service Areas */}
            <ServiceAreas areas={serviceAreas} />

            {/* Hours */}
            <HoursDisplay hours={business.hours} />
          </div>

          {/* Right sidebar: Map + quick actions */}
          <div className="md:col-span-1">
            {/* Map */}
            {business.latitude && business.longitude && (
              <div className="rounded-lg overflow-hidden border bg-gray-100">
                <iframe
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${business.latitude},${business.longitude}&z=14&output=embed`}
                  title={`${business.name} location`}
                />
              </div>
            )}

            {/* Quick actions — full width on mobile */}
            <div className="mt-4 flex flex-col sm:flex-row md:flex-col gap-3">
              {business.phone && (
                <a href={`tel:${business.phone}`}
                  className="flex-1 text-center bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-800 transition">
                  <Phone className="mr-1.5 inline h-4 w-4" aria-hidden="true" />Call {business.name}
                </a>
              )}
              {business.website && (
                <a href={business.website} target="_blank" rel="noopener noreferrer"
                  className="flex-1 text-center border border-blue-700 text-blue-700 py-3 px-4 rounded-lg font-semibold hover:bg-blue-50 transition">
                  <Globe className="mr-1.5 inline h-4 w-4" aria-hidden="true" />Visit Website
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related businesses */}
      {related.length > 0 && (
        <section className="bg-gray-50 py-8 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-xl font-bold mb-4">Other {catName} in {cityName}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {related.map((biz: any) => (
                <a key={biz.id} href={`/business/${biz.slug}`}
                  className="border rounded-lg p-4 hover:border-blue-400 transition bg-white">
                  <h3 className="font-semibold text-blue-700">{biz.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    {biz.rating && <StarRating rating={biz.rating} />}
                    {biz.review_count > 0 && (
                      <span className="text-gray-500 text-xs">({biz.review_count})</span>
                    )}
                  </div>
                  {biz.address && (
                    <p className="text-gray-500 text-sm mt-1 line-clamp-1">{biz.address}</p>
                  )}
                </a>
              ))}
            </div>
            <a href={`/${catSlug}/${citySlug}`}
              className="mt-4 inline-block text-blue-700 hover:underline text-sm font-medium">
              View all {catName.toLowerCase()} in {cityName} →
            </a>
          </div>
        </section>
      )}

      {/* Cross-city links for this category */}
      <section className="max-w-5xl mx-auto py-8 px-4">
        <h2 className="text-xl font-bold mb-4">{catName} in Other Johnson County Cities</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {cities
            .filter((c: any) => c.slug !== citySlug)
            .slice(0, 8)
            .map((c: any) => (
              <a key={c.slug} href={`/${catSlug}/${c.slug}`}
                className="border rounded-lg p-3 hover:border-blue-400 transition text-center">
                <span className="font-medium text-sm">{c.name}</span>
              </a>
            ))}
        </div>
      </section>
    </>
  );
}