import { createFileRoute } from "@tanstack/react-router";
import { validateFunnelSearch } from "@/lib/funnel-params";
import SensorySeeker from "@/pages/SensorySeeker";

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
          "A 90-page guide with 11 printables, scripts, and routines for parents of kids with ADHD, ages 5 to 11. From an OT mom. $27 instant download.",
      },
      {
        property: "og:title",
        content: "The ADHD Survival Toolkit for Parents",
      },
      {
        property: "og:description",
        content:
          "A 90-page guide with 11 printables, scripts, and routines for parents of kids with ADHD, ages 5 to 11. From an OT mom. $27 instant download.",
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
  }),
  component: SensorySeeker,
});
