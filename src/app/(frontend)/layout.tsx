import React from "react"
import type { Metadata, Viewport } from "next"
import Script from "next/script"
import { BodyCustomCode, renderHeadCustomCode } from "@/lib/make-custom-code"
import {
  makeSiteSettings,
  sanitizeHtmlAttribute,
} from "@/lib/make-site-settings"
import "./styles.css"

const defaultTitle = "Yellowbell Laundry Station"
const title = makeSiteSettings.title ?? defaultTitle
const description =
  makeSiteSettings.description ??
  "Laundry services and shop management for Yellowbell Laundry Station"
const favicon = makeSiteSettings.icons?.icon ?? "/apple-touch-icon.png"
const socialImage = makeSiteSettings.openGraph?.image
const googleAnalyticsId = sanitizeHtmlAttribute(
  makeSiteSettings.analytics?.googleAnalyticsId,
)

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title,
  description,
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Yellowbell",
    startupImage: [
      {
        url: "/apple-splash.png",
        media: "(orientation: portrait)",
      },
      {
        url: "/apple-splash.png",
        media: "(orientation: landscape)",
      },
    ],
  },
  robots:
    makeSiteSettings.robots?.index === false
      ? { follow: false, index: false }
      : undefined,
  icons: {
    icon: [
      { url: "/apple-touch-icon.png", sizes: "512x512", type: "image/png" },
      { url: favicon },
    ],
    shortcut: favicon,
    apple: [
      { url: "/apple-touch-icon.png", sizes: "512x512", type: "image/png" },
    ],
  },
  openGraph: {
    title,
    description,
    images: socialImage ? [socialImage] : undefined,
  },
  twitter: socialImage
    ? {
        card: "summary_large_image",
        images: [socialImage],
      }
    : undefined,
}

export const viewport: Viewport = {
  themeColor: "#FEEFB8",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const language = sanitizeHtmlAttribute(makeSiteSettings.language) || "en"
  const addBypassLinks = makeSiteSettings.accessibility?.addBypassLinks === true
  const customScripts = makeSiteSettings.customScripts

  return (
    <html
      lang={language}
      data-scroll-behavior="smooth"
      style={{ backgroundColor: "#FEEFB8" }}
    >
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <link
          rel="apple-touch-startup-image"
          href="/apple-splash.png"
          media="(orientation: portrait)"
        />
        <Script id="preview-event-compat" strategy="beforeInteractive">
          {`
if (typeof Event !== "undefined" && !Event.prototype.getModifierState) {
  Object.defineProperty(Event.prototype, "getModifierState", {
    configurable: true,
    value: function () { return false; }
  });
}
`}
        </Script>
        {renderHeadCustomCode(customScripts?.headStart, "head-start")}
        {renderHeadCustomCode(customScripts?.headEnd, "head-end")}
      </head>
      <body
        className="min-h-screen bg-[#FEEFB8] text-zinc-950 antialiased"
        style={{ backgroundColor: "#FEEFB8" }}
      >
        <BodyCustomCode html={customScripts?.bodyStart} />
        {addBypassLinks && (
          <a className="figma-bypass-link" href="#root">
            Skip to content
          </a>
        )}
        <div id="root" tabIndex={-1}>
          {children}
        </div>
        {googleAnalyticsId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="figma-google-analytics" strategy="afterInteractive">
              {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(googleAnalyticsId)});
`}
            </Script>
          </>
        )}
        <Script id="register-sw" strategy="afterInteractive">
          {`
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("/sw.js").catch(function () {});
  });
}
`}
        </Script>
        <BodyCustomCode html={customScripts?.bodyEnd} />
      </body>
    </html>
  )
}