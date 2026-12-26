import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Link,
  Outlet,
  Scripts,
  useLocation,
  useRouter,
} from "@tanstack/react-router";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { CartProvider } from "@/contexts/CartContext";
import { reportVibeError } from "@/lib/vibe-error-reporting";
import { syncAttributionIntoUrl } from "@/lib/attribution";
import { TrackingDebugBadge } from "@/components/tracking/TrackingDebugBadge";
import NotFound from "@/pages/NotFound";
import appCss from "../styles.css?url";

const description =
  "A 90-page guide with 11 printables, scripts, and routines for parents of kids with ADHD, ages 5 to 11. From an OT mom. $27 instant download.";
const title = "The ADHD Survival Toolkit for Parents";
const socialImage =
  "https://assets.cdn.filesafe.space/xWSBzdJJ6NYTrKHfisEx/media/6acd750a011eef2fd1560543.png";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1.0" },
        { title },
        { name: "description", content: description },
        { name: "author", content: "Modern Mom University" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:image", content: socialImage },
        { property: "og:url", content: "/" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: socialImage },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Krona+One&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Gochi+Hand&display=swap",
        },
        {
          rel: "icon",
          type: "image/png",
          href: "https://vibe.filesafe.space/meta/1791786433923042602/favicon.png",
        },
        { rel: "canonical", href: "/" },
      ],
      scripts: [
        {
          src: "https://analytics.m4suite.com/m4a.js",
          "data-key": "m4a_80ad7df7d4cd4fc0bcf61677f70ad4ff",
          async: true,
        },
        {
          children:
            '(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "zv71a7dsoc");',
        },
        {
          // Meta Pixel base snippet (Pixel 1051045441239381). The
          // __mmuMetaPixelInit flag makes init + PageView run exactly once even
          // if the snippet is ever evaluated twice, and the inner loader still
          // bails out when window.fbq already exists.
          children:
            "(function(){if(window.__mmuMetaPixelInit)return;window.__mmuMetaPixelInit=true;!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');window.fbq('init','1051045441239381');window.fbq('track','PageView');})();",
        },
      ],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFound,
    errorComponent: RootError,
  },
);

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        {/* Meta Pixel fallback for browsers without JavaScript. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=1051045441239381&ev=PageView&noscript=1" />',
          }}
        />
      </head>
      <body>
        {children}
        {/*
          M4Suite external tracking — declared exactly once, before the closing
          </body>, so it loads on every route without duplicate script tags.
          Kept ahead of <Scripts /> so it is part of the server-rendered body.
        */}
        <script
          src="https://link.m4suite.com/js/external-tracking.js"
          data-tracking-id="tk_de4cbd38ef664e138d3fa5ec000f5883"
        />
        <script
          src="https://link.m4suite.com/js/form_embed.js"
          type="text/javascript"
        />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <AttributionSync />
          <Outlet />
          <TrackingDebugBadge />
        </TooltipProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}

/**
 * Keeps the stored attribution params in the address bar on every route
 * transition, so a CTA or the payment SDK that drops the query string cannot
 * break channel attribution or contact matching.
 */
function AttributionSync() {
  const location = useLocation();
  useEffect(() => {
    syncAttributionIntoUrl();
  }, [location.href]);
  return null;
}

function RootError({ error, reset }: { error: unknown; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    console.error(error);
    reportVibeError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold">This page didn't load</h1>
        <p className="mt-3 text-muted-foreground">
          Please try again or return to the home page.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            className="rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
          >
            Try again
          </button>
          <Link
            className="rounded-md border border-border px-4 py-2 font-medium"
            to="/"
          >
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
