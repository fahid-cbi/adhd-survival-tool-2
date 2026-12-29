import { createFileRoute } from "@tanstack/react-router";
import { validateFunnelSearch } from "@/lib/funnel-params";
import SensorySeeker from "@/pages/SensorySeeker";
import { HERO_VIDEO_POSTER } from "@/components/sensory/RdtSections";

/**
 * Webfont files used by the hero (headline + body copy). Preloading them means
 * the first paint already uses the real font metrics, so the headline never
 * reflows when the webfonts swap in — that reflow was the page's only
 * meaningful layout shift on mobile.
 */
const KRONA_ONE_WOFF2 =
  "https://fonts.gstatic.com/s/kronaone/v15/jAnEgHdjHcjgfIb1ZcUyNoWg.woff2";
const POPPINS_400_WOFF2 =
  "https://fonts.gstatic.com/s/poppins/v24/pxiEyp8kv8JHgFVrJJfecg.woff2";
const POPPINS_700_WOFF2 =
  "https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLCz7Z1xlFQ.woff2";
const POPPINS_800_WOFF2 =
  "https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLDD4Z1xlFQ.woff2";
// Poppins 600 sets the price lines and Gochi Hand sets the handwritten asides,
// so both are preloaded too: a late swap in either one reflows the hero.
const POPPINS_600_WOFF2 =
  "https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLEj6Z1xlFQ.woff2";
const GOCHI_HAND_WOFF2 =
  "https://fonts.gstatic.com/s/gochihand/v27/hES06XlsOjtJsgCkx1Pkfon_-w.woff2";

export const Route = createFileRoute("/")({
  validateSearch: validateFunnelSearch,
  head: () => ({
    meta: [
      {
        title: "The ADHD Survival Toolkit for Parents | Modern Mom University",
      },
      {
        name: "description",
        content:
          "A 56-page guide, 4 wall posters, and the Interactive Hub for parents of kids with ADHD, ages 4 to 10. From an OT mom. $27 instant download.",
      },
      // The route owns every tag in <head> so the server HTML and the first
      // client render are identical. Without it, a host or platform that
      // injects its own robots tag (preview deployments do) leaves an extra
      // <head> child that React cannot hydrate.
      { name: "robots", content: "index, follow" },
      {
        property: "og:title",
        content: "The ADHD Survival Toolkit for Parents",
      },
      {
        property: "og:description",
        content:
          "A 56-page guide, 4 wall posters, and the Interactive Hub for parents of kids with ADHD, ages 4 to 10. From an OT mom. $27 instant download.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content:
          "https://assets.cdn.filesafe.space/xWSBzdJJ6NYTrKHfisEx/media/6acd750a011eef2fd1560543.png",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content:
          "https://assets.cdn.filesafe.space/xWSBzdJJ6NYTrKHfisEx/media/6acd750a011eef2fd1560543.png",
      },
    ],
    links: [
      // Hero cover frame: eager + high priority so the reel's first frame is
      // there immediately (the reel is a <video>, so this is its poster image).
      {
        rel: "preload",
        as: "image",
        href: HERO_VIDEO_POSTER,
        fetchPriority: "high",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: KRONA_ONE_WOFF2,
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: POPPINS_400_WOFF2,
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: POPPINS_700_WOFF2,
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: POPPINS_800_WOFF2,
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: POPPINS_600_WOFF2,
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: GOCHI_HAND_WOFF2,
        crossOrigin: "anonymous",
      },
    ],
  }),
  component: SensorySeeker,
});
