import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { OverlayRoot } from "@/components/overlay-root";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.tagline,
};

// Runs before first paint to set theme/motion without a flash. Mirrors the
// logic in src/lib/preferences.ts (which can't be imported into this inline script).
const themeInit = `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.classList.toggle('dark',t==='dark');document.documentElement.style.colorScheme=t;var m=localStorage.getItem('portfolio-motion');if(['full','reduced','off'].indexOf(m)===-1){m=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'reduced':'full';}document.documentElement.setAttribute('data-motion',m);}catch(e){document.documentElement.setAttribute('data-motion','full');}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <Nav />
        <main id="top">{children}</main>
        <Footer />
        <OverlayRoot />
      </body>
    </html>
  );
}
