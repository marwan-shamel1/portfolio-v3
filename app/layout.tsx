import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { INTRO_TIMELINE } from "@/components/intro-timeline";
import { INTRO_MARKUP } from "@/components/intro-markup";

// self-hosted so the build never waits on Google Fonts
const montserrat = localFont({
  src: [{ path: "./fonts/montserrat-latin.woff2", weight: "300 800", style: "normal" }],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Marwan Shamel — Software engineer, backend developer",
  description:
    "Backend developer in Cairo. Node.js and Express REST APIs, Python services with FastAPI, Flask and Django, SQL and MongoDB, and two years of machine learning in computer vision and NLP.",
  metadataBase: new URL("https://marwan-shamel-portfolio.vercel.app"),
  openGraph: {
    title: "Marwan Shamel — Software engineer, backend developer",
    description:
      "Backend developer in Cairo. Node.js and Express REST APIs, Python services, SQL and MongoDB, and machine learning in computer vision and NLP.",
    type: "website",
    images: ["/portrait.jpg"],
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml," +
          encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#dc143c"/><text x="32" y="43" font-family="Helvetica,Arial,sans-serif" font-size="28" font-weight="700" fill="#fff" text-anchor="middle">MS</text></svg>'
          ),
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0e12" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <head>
        {/* set before paint so the hero does not flash behind the intro card */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.intro='playing';document.documentElement.style.overflow='hidden'}catch(e){}" +
              "try{document.documentElement.dataset.theme=localStorage.getItem('theme')==='dark'?'dark':'light'}catch(e){}",
          }}
        />
      </head>
      <body>
        {children}
        {/* the intro panel is inert HTML plus one inline script, outside React */}
        <div dangerouslySetInnerHTML={{ __html: INTRO_MARKUP }} />
        <script dangerouslySetInnerHTML={{ __html: INTRO_TIMELINE }} />
      </body>
    </html>
  );
}
