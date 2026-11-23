import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Home } from "lucide-react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "JoCo Home Pros — Find Trusted Home Services in Johnson County, KS",
    template: "%s | JoCo Home Pros",
  },
  description:
    "Find the best home service professionals in Johnson County, Kansas. Trusted HVAC, plumbing, roofing, landscaping, and more in Overland Park, Olathe, Lenexa, Leawood, and surrounding areas.",
  keywords: [
    "Johnson County Kansas",
    "home services",
    "HVAC Overland Park",
    "plumber Olathe",
    "roofing Lenexa",
    "landscaping Leawood",
    "electrician Shawnee",
    "home repair JoCo",
    "contractors Kansas",
  ],
  openGraph: {
    siteName: "JoCo Home Pros",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Motion bootstrap: html.js gate + IntersectionObserver entrances for every
// [data-animate] element. Without script the gate class never lands and the
// content stays visible unconditionally.
const MOTION_SCRIPT = `(function(){var d=document.documentElement;d.classList.add("js");var els=document.querySelectorAll("[data-animate]");if(!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in-view");});return;}var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in-view");io.unobserve(en.target);}});},{threshold:0.12,rootMargin:"0px 0px -8% 0px"});els.forEach(function(e){io.observe(e);});})();`;

// Found-photography credits (CC), required by licence. See assets/credits.json.
const PHOTO_CREDITS = (
  <p className="mx-auto mt-3 max-w-[62ch] text-[13px] leading-relaxed text-gray-400">
    Pictures:{" "}
    <a
      className="underline underline-offset-2 hover:text-gray-400"
      href="https://commons.wikimedia.org/w/index.php?curid=2707289"
    >
      Roofers
    </a>{" "}
    and{" "}
    <a
      className="underline underline-offset-2 hover:text-gray-400"
      href="https://commons.wikimedia.org/w/index.php?curid=61474309"
    >
      roof shingles
    </a>{" "}
    by Joe Mabel (CC BY-SA 3.0 / CC BY 4.0),{" "}
    <a
      className="underline underline-offset-2 hover:text-gray-400"
      href="https://commons.wikimedia.org/w/index.php?curid=26463251"
    >
      Franklin Park, Prairie Village
    </a>{" "}
    by Paulmcdonald (CC BY-SA 3.0),{" "}
    <a
      className="underline underline-offset-2 hover:text-gray-400"
      href="https://commons.wikimedia.org/wiki/File:FOSTER_HOME,_HOPE,_HEMPSTEAD_COUNTY,_AR.jpg"
    >
      craftsman home
    </a>{" "}
    by Jerrye &amp; Roy Klotz (CC BY-SA 4.0), via Wikimedia Commons
  </p>
);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900 antialiased`}>
        <Header />
        <main className="min-h-dvh">{children}</main>
        <footer className="bg-gray-900 text-gray-400">
          <div className="joco-container py-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  JoCo Home Pros
                </h3>
                <p className="mt-2 max-w-[62ch] text-base">
                  The trusted directory for home service professionals in
                  Johnson County, Kansas.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white">Popular Services</h4>
                <ul className="mt-2 space-y-1 text-sm">
                  <li>
                    <a href="/hvac" className="hover:text-white">
                      HVAC Repair
                    </a>
                  </li>
                  <li>
                    <a href="/plumbing" className="hover:text-white">
                      Plumbing
                    </a>
                  </li>
                  <li>
                    <a href="/roofing" className="hover:text-white">
                      Roofing
                    </a>
                  </li>
                  <li>
                    <a href="/landscaping" className="hover:text-white">
                      Landscaping
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white">Cities</h4>
                <ul className="mt-2 space-y-1 text-sm">
                  <li>
                    <a href="/overland-park" className="hover:text-white">
                      Overland Park
                    </a>
                  </li>
                  <li>
                    <a href="/olathe" className="hover:text-white">
                      Olathe
                    </a>
                  </li>
                  <li>
                    <a href="/lenexa" className="hover:text-white">
                      Lenexa
                    </a>
                  </li>
                  <li>
                    <a href="/leawood" className="hover:text-white">
                      Leawood
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-10 pt-6 text-center text-sm">
              <p>© {new Date().getFullYear()} JoCo Home Pros. All rights reserved.</p>
              <p className="mx-auto mt-1 max-w-[62ch]">
                Serving Johnson County, Kansas: Overland Park, Olathe, Lenexa,
                Leawood, Shawnee, Gardner, Prairie Village, Merriam, De Soto
              </p>
              {PHOTO_CREDITS}
            </div>
          </div>
        </footer>
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
      </body>
    </html>
  );
}

function Header() {
  const navLinks = [
    { href: "/hvac", label: "HVAC" },
    { href: "/plumbing", label: "Plumbing" },
    { href: "/roofing", label: "Roofing" },
    { href: "/landscaping", label: "Landscaping" },
    { href: "/electrician", label: "Electrician" },
    { href: "/handyman", label: "Handyman" },
    { href: "/categories", label: "All Services" },
  ];

  return (
    <header className="bg-white">
      <nav className="joco-container flex items-center justify-between py-4">
        <a href="/" className="flex items-center gap-2 text-xl font-bold text-blue-700">
          <Home className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
          JoCo Home Pros
        </a>
        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-blue-700">
              {link.label}
            </a>
          ))}
        </div>
        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-gray-600 p-2 -mr-2"
          aria-label="Menu"
          aria-expanded="false"
          data-mobile-menu-toggle
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
      </nav>
      {/* Mobile menu dropdown */}
      <div className="md:hidden hidden bg-white shadow-lg" data-mobile-menu>{/* taste-skill-ignore: the menu is a real overlay, floats over the page */}
        <div className="joco-container py-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-3 text-gray-700 hover:text-blue-700 font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: `
        document.querySelector('[data-mobile-menu-toggle]')?.addEventListener('click', function() {
          var menu = document.querySelector('[data-mobile-menu]');
          var btn = this;
          var isOpen = !menu.classList.contains('hidden');
          menu.classList.toggle('hidden');
          btn.setAttribute('aria-expanded', !isOpen);
        });
      ` }} />
    </header>
  );
}
