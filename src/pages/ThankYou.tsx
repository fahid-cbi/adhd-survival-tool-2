import { useEffect, useState } from "react";
import { readCheckoutOrder, type CheckoutOrder } from "@/integrations/payments";
import { persistFunnelParams } from "@/lib/funnel-params";
import { mergeUpsellIntoOrder } from "@/lib/upsell-order";
import { isBrainBoostOnlyOrder, readBaseOrder } from "@/lib/upsell-fallback";
import { trackMetaPurchaseOnce } from "@/lib/meta-pixel";
import { AttributionHiddenFields } from "@/components/tracking/AttributionHiddenFields";

const EMBLEM_URL =
  "https://files.leadconnectorhq.com/file/6afa37a77c3b573a62633536/mmu-email-logo.png";

const INSTAGRAM_PROFILE = "https://www.instagram.com/modernmomuniversity/";

const INSTAGRAM_POSTS = [
  "Df3TMTDhbza",
  "DfdbViqjkxo",
  "DfHpiBuBXge",
  "DgoAgXaRoaR",
];

const SERIF = "'Cormorant Garamond', Georgia, serif";

type DownloadFile = { label: string; url: string; note?: string };

const SENSORY_SEEKER_FILE: DownloadFile = {
  label: "Open Your Sensory Seeker Hub",
  url: "https://sensoryhub.modernmomuniversity.com",
  note: "All your printable PDFs are in the Printables tab, including your 85-page Workbook and your 4 Wall Posters in 11\u00d714 and 18\u00d724.",
};

const ADHD_TOOLKIT_FILE: DownloadFile = {
  label: "Open Your ADHD Survival Hub",
  url: "https://adhdhub.modernmomuniversity.com",
  note: "All your printable PDFs are in the Printables tab, including your 56-page Workbook, your 4 Wall Posters in 11\u00d714, and sheets you can print at home.",
};

const SCHOOL_PACK_FILE: DownloadFile = {
  label: "Download The School Pack",
  url: "https://drive.google.com/file/d/1dd33olg19xzIBGOXjs-v257_-KOWWUzW/view?usp=sharing",
};

const HOMEWORK_PACK_FILE: DownloadFile = {
  label: "Download Homework & Screens Pack",
  url: "https://drive.google.com/file/d/1ebHuAhONobd-TFz0kXUbZncJpinKj_7c/view?usp=drivesdk",
};

const BRAIN_BOOST_FILES: DownloadFile[] = [
  {
    label: "Download Brain Boost Cards (Printable)",
    url: "https://drive.google.com/file/d/1LsIn1om194rpI3h48Nxraf1ELqzt-O-K/view",
  },
  {
    label: "Download Brain Boost Cards (Phone Version)",
    url: "https://drive.google.com/file/d/1mfxF8mZyG_LgMZjZ9zuz1x_lGeVa3iCh/view",
  },
];

/** Purchased productId -> the files that buyer can open right away. */
const DOWNLOAD_MAP: Record<string, DownloadFile[]> = {
  "6aac2dab4c5e7b0f3e5541aa": [SENSORY_SEEKER_FILE],
  "6acd1f2fa332b9e6cd1f9adf": [ADHD_TOOLKIT_FILE],
  "6adbcebf4533224cad04dcf5": [ADHD_TOOLKIT_FILE],
  "6ad55267b5505583cb23f52c": [SENSORY_SEEKER_FILE, ADHD_TOOLKIT_FILE],
  "6ac7fa68fd6e88b1d4c135e5": [SENSORY_SEEKER_FILE, SCHOOL_PACK_FILE],
  "6afa2bed3c710e6aa116318b": [SCHOOL_PACK_FILE],
  "6aea28e6c8660af2460ce463": [HOMEWORK_PACK_FILE],
  "6b0d9efea9d8bbbc6381e98a": BRAIN_BOOST_FILES,
};

/** Every file the merged order entitles the buyer to, deduplicated by URL. */
function downloadsForOrder(order: CheckoutOrder): DownloadFile[] {
  const seen = new Set<string>();
  const files: DownloadFile[] = [];
  for (const line of order.lines) {
    for (const file of DOWNLOAD_MAP[line.productId] ?? []) {
      if (seen.has(file.url)) continue;
      seen.add(file.url);
      files.push(file);
    }
  }
  return files;
}

function formatMoney(amount: number, currency: string) {
  const code = currency.toUpperCase();
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${code}`;
  }
}

function describeInterval(count: number, interval: string) {
  if (count <= 1) return `every ${interval}`;
  return `every ${count} ${interval}s`;
}

function ReceiptRow({
  label,
  value,
  emphasis = false,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
}) {
  return (
    <div
      className={
        emphasis
          ? "flex items-center justify-between border-t border-[#FDEDD3] pt-3 text-base font-bold text-[#052845]"
          : "flex items-center justify-between text-sm text-[#414B56]"
      }
    >
      <dt>{label}</dt>
      <dd className="font-semibold tabular-nums">{value}</dd>
    </div>
  );
}

function OrderReceipt({
  order,
  upsellAdded,
}: {
  order: CheckoutOrder;
  upsellAdded: boolean;
}) {
  const { currency, totals } = order;
  const discount = totals.discount ?? 0;
  const taxes = totals.taxes.filter((t) => !t.inclusive && t.amount > 0);

  return (
    <section
      aria-labelledby="receipt-heading"
      className="mt-10 rounded-[20px] border-2 border-[#FDEDD3] bg-white px-6 py-8 text-left shadow-sm sm:px-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#FDEDD3] pb-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#8E5F21]">
            Order receipt
          </p>
          <h2
            id="receipt-heading"
            className="mt-1 text-2xl font-bold leading-snug text-[#052845] sm:text-3xl"
            style={{ fontFamily: SERIF }}
          >
            Here&apos;s what you ordered
          </h2>
        </div>
        <p className="text-sm text-[#6B7280]">
          Order{" "}
          <span className="font-bold text-[#052845] break-all">
            {order.orderId}
          </span>
        </p>
      </div>

      {order.lines.length > 0 && (
        <ul className="divide-y divide-[#FDEDD3]">
          {order.lines.map((line, index) => (
            <li
              key={`${line.priceId}-${index}`}
              className="flex items-center gap-4 py-4"
            >
              {line.image ? (
                <img
                  src={line.image}
                  alt=""
                  loading="lazy"
                  className="h-14 w-14 flex-none rounded-lg bg-[#FDF5EA] object-cover"
                />
              ) : null}
              <div className="min-w-0 flex-1">
                <p className="break-words font-bold text-[#052845]">
                  {line.name}
                </p>
                <p className="text-sm text-[#6B7280]">
                  Qty {line.quantity} × {formatMoney(line.unitAmount, currency)}
                  {line.recurring
                    ? ` · billed ${describeInterval(
                        line.recurring.intervalCount,
                        line.recurring.interval,
                      )}`
                    : ""}
                </p>
              </div>
              <p className="flex-none font-bold tabular-nums text-[#052845]">
                {formatMoney(line.unitAmount * line.quantity, currency)}
              </p>
            </li>
          ))}
        </ul>
      )}

      <dl className="mt-4 space-y-2 border-t border-[#FDEDD3] pt-4">
        <ReceiptRow
          label="Subtotal"
          value={formatMoney(totals.subtotal, currency)}
        />
        {discount > 0 && (
          <ReceiptRow
            label={
              totals.couponCode ? `Discount (${totals.couponCode})` : "Discount"
            }
            value={`-${formatMoney(discount, currency)}`}
          />
        )}
        {taxes.map((t, i) => (
          <ReceiptRow
            key={`${t.name}-${i}`}
            label={t.name}
            value={formatMoney(t.amount, currency)}
          />
        ))}
        {totals.deliveryCost ? (
          <ReceiptRow
            label="Delivery"
            value={formatMoney(totals.deliveryCost, currency)}
          />
        ) : null}
        {totals.giftCard ? (
          <ReceiptRow
            label="Gift card"
            value={`-${formatMoney(totals.giftCard, currency)}`}
          />
        ) : null}
        <ReceiptRow
          label="Total paid today"
          value={formatMoney(order.amount, currency)}
          emphasis
        />
        {upsellAdded ? (
          <p className="pt-1 text-sm text-[#6B7280]">
            Includes your $12 Brain Boost Cards add-on: one click, same saved
            card.
          </p>
        ) : null}
        {totals.recurring ? (
          <p className="pt-2 text-sm text-[#6B7280]">
            Then {formatMoney(totals.recurring.amount, currency)}{" "}
            {describeInterval(
              totals.recurring.intervalCount,
              totals.recurring.interval,
            )}
          </p>
        ) : null}
      </dl>
    </section>
  );
}

function InstantDownloads({ files }: { files: DownloadFile[] }) {
  return (
    <section
      aria-labelledby="downloads-heading"
      className="mt-10 rounded-[20px] border-2 border-[#FDEDD3] bg-white px-6 py-8 text-left shadow-sm sm:px-8"
    >
      <h2
        id="downloads-heading"
        className="text-2xl font-bold leading-snug text-[#052845] sm:text-3xl"
        style={{ fontFamily: SERIF }}
      >
        Your Instant Downloads
      </h2>
      <p className="mt-3 text-base leading-relaxed text-[#414B56]">
        Tap below to open your files right now. We&apos;ve also emailed these
        links to your inbox so you always have them.
      </p>

      {files.some((file) => file.note) ? (
        <p className="mt-4 rounded-lg bg-[#FDF5EA] px-4 py-3 text-sm leading-relaxed text-[#052845]">
          Phone tip: Open your Hub on your phone and tap Share, then Add to Home
          Screen, so it sits right beside your apps.
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3">
        {files.map((file) => (
          <div key={file.url}>
            <a
              href={file.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E4572E] px-5 py-4 text-center text-base font-bold text-white shadow-md transition hover:brightness-110 active:scale-[0.99]"
            >
              <svg
                className="h-5 w-5 flex-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12" />
                <path d="m7 11 5 5 5-5" />
                <path d="M5 21h14" />
              </svg>
              <span>{file.label}</span>
            </a>
            {file.note ? (
              <p className="mt-2 px-1 text-sm leading-relaxed text-[#414B56]">
                {file.note}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ThankYou() {
  // The paid order lives in this browser tab only, so read it after hydration.
  const [order, setOrder] = useState<CheckoutOrder | null>(null);
  const [upsellAdded, setUpsellAdded] = useState(false);

  useEffect(() => {
    persistFunnelParams();
    const paid = readCheckoutOrder();
    // The wallet fallback pays the $12 add-on through its own checkout, which
    // writes its own (add-on only) order summary. When that happened, build the
    // receipt from the order saved before it, so the buyer still sees the
    // toolkit AND the add-on.
    const base = readBaseOrder();
    const source = base && (!paid || isBrainBoostOnlyOrder(paid)) ? base : paid;
    if (!source) {
      // No paid order in this tab: report the visit without a value.
      trackMetaPurchaseOnce(null);
      return;
    }
    // Fold an accepted $12 Brain Boost upsell into the same receipt.
    const merged = mergeUpsellIntoOrder(source);
    setOrder(merged.order);
    setUpsellAdded(merged.upsellAdded);
    // Meta Pixel Purchase — once per order per session, so a refresh of
    // /thank-you never double-counts the sale.
    trackMetaPurchaseOnce(merged.order);
  }, []);

  // Files this buyer can open right now (empty when nothing matches).
  const downloads = order ? downloadsForOrder(order) : [];

  return (
    <div className="min-h-screen bg-[#FDF9F4] font-sans text-[#414B56]">
      <AttributionHiddenFields formId="thank-you" />
      {/* Top color bar */}
      <div className="flex h-2" aria-hidden="true">
        <span className="flex-1 bg-[#3F6FD1]" />
        <span className="flex-1 bg-[#2FA8B8]" />
        <span className="flex-1 bg-[#F5A623]" />
        <span className="flex-1 bg-[#E4572E]" />
        <span className="flex-1 bg-[#7B4EA8]" />
      </div>

      <main className="mx-auto max-w-[760px] px-6 pb-16 pt-12 text-center">
        {/* Logo */}
        <img
          src={EMBLEM_URL}
          alt="Modern Mom University logo"
          width={240}
          height={239}
          decoding="async"
          className="mx-auto h-20 w-auto"
        />

        <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.28em] text-[#8E5F21]">
          Thank you
        </p>

        <h1
          className="mt-3 text-4xl font-bold leading-tight text-[#052845] sm:text-5xl"
          style={{ fontFamily: SERIF }}
        >
          Your order is complete.
        </h1>

        {/* The subtitle depends on the order read after hydration. Reserving its
            height means the swap cannot push the cards below it down (CLS). */}
        <p className="mt-5 min-h-[88px] text-base leading-relaxed text-[#414B56] sm:min-h-[64px] sm:text-lg">
          {order
            ? downloads.length > 0
              ? "Your instant downloads and receipt are below, and we've also emailed your links to your inbox."
              : "Your receipt is below. Your digital products are on their way to your inbox."
            : "Thank you for your purchase. Your digital products are on their way to your inbox."}
        </p>

        {order && downloads.length > 0 && (
          <InstantDownloads files={downloads} />
        )}

        {order && <OrderReceipt order={order} upsellAdded={upsellAdded} />}

        {/* Email delivery section */}
        <div className="mt-10 rounded-[20px] border-2 border-[#FDEDD3] bg-white px-6 py-8 text-left shadow-sm sm:px-8">
          <h2
            className="text-2xl font-bold leading-snug text-[#052845] sm:text-3xl"
            style={{ fontFamily: SERIF }}
          >
            Can&apos;t find it? Here&apos;s where to look.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#414B56]">
            Sometimes our emails hide in the wrong folder. Check these three
            places before you worry:
          </p>

          <ul className="mt-6 space-y-5">
            <li className="flex items-start gap-4">
              <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#F5A623] text-sm font-bold text-white">
                1
              </span>
              <p className="text-base leading-relaxed text-[#414B56]">
                <span className="font-bold text-[#052845]">Your inbox</span>:
                the email should arrive within a few minutes. If you have
                multiple inboxes, check the one you used at checkout.
              </p>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#E4572E] text-sm font-bold text-white">
                2
              </span>
              <p className="text-base leading-relaxed text-[#414B56]">
                <span className="font-bold text-[#052845]">
                  Your Promotions tab:
                </span>{" "}
                Gmail sometimes files our emails here. Drag it to your main
                inbox so future emails land where you&apos;ll see them.
              </p>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#7B4EA8] text-sm font-bold text-white">
                3
              </span>
              <p className="text-base leading-relaxed text-[#414B56]">
                <span className="font-bold text-[#052845]">
                  Your Spam folder:
                </span>{" "}
                If it landed here, mark it as <em>&quot;Not spam&quot;</em> so
                we can reach you next time.
              </p>
            </li>
          </ul>

          <div className="mt-6 rounded-xl bg-[#FDF5EA] px-5 py-4">
            <p className="text-sm leading-relaxed text-[#414B56]">
              <span className="font-bold text-[#052845]">Tip:</span> Add us to
              your contacts so our emails never get filtered again.
            </p>
          </div>
        </div>

        {/* Instagram section */}
        <div className="mt-16">
          <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#8E5F21]">
            Follow along
          </p>
          <h2
            className="mt-3 text-3xl font-bold leading-tight text-[#052845] sm:text-4xl"
            style={{ fontFamily: SERIF }}
          >
            Join us on Instagram
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#414B56] sm:text-lg">
            Daily ADHD parenting tips, real-life moments, and tools you can use
            tonight. Come say hi. We&apos;re @modernmomuniversity.
          </p>

          <div className="mt-6">
            <a
              href={INSTAGRAM_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E4572E] to-[#F5A623] px-8 py-4 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_6px_20px_-6px_rgba(228,87,46,0.5)] transition hover:brightness-110 active:scale-[0.98]"
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.05-.41-2.22C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41C8.42 2.17 8.8 2.16 12 2.16zm0 1.8c-3.15 0-3.5.01-4.74.07-1.14.05-1.76.24-2.17.4-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.41-.35 1.03-.4 2.17-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.05 1.14.24 1.76.4 2.17.21.55.47.94.88 1.35.41.41.8.67 1.35.88.41.16 1.03.35 2.17.4 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c1.14-.05 1.76-.24 2.17-.4.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.41.35-1.03.4-2.17.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.05-1.14-.24-1.76-.4-2.17a3.64 3.64 0 0 0-.88-1.35 3.64 3.64 0 0 0-1.35-.88c-.41-.16-1.03-.35-2.17-.4-1.24-.06-1.59-.07-4.74-.07zm0 3.06a4.98 4.98 0 1 0 0 9.96 4.98 4.98 0 0 0 0-9.96zm0 8.22a3.24 3.24 0 1 1 0-6.48 3.24 3.24 0 0 1 0 6.48zm6.34-8.42a1.16 1.16 0 1 1-2.32 0 1.16 1.16 0 0 1 2.32 0z" />
              </svg>
              Follow @modernmomuniversity
            </a>
          </div>

          {/* Instagram post grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {INSTAGRAM_POSTS.map((postId) => (
              <div
                key={postId}
                className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5"
              >
                <iframe
                  src={`https://www.instagram.com/p/${postId}/embed/captioned/`}
                  title={`Instagram post ${postId}`}
                  loading="lazy"
                  scrolling="no"
                  className="h-[500px] w-full border-0"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Start with Find It Fast section */}
        <div className="mx-auto mt-16 max-w-xl space-y-3 text-left">
          <h2
            className="text-2xl font-bold leading-snug text-[#052845] sm:text-3xl"
            style={{ fontFamily: SERIF }}
          >
            Start with Find It Fast.
          </h2>
          <p className="text-base leading-relaxed text-[#414B56] sm:text-lg">
            Open the guide tonight, find today&apos;s hardest moment, and try
            one tool tomorrow morning. The Engine Meter is the easiest place to
            start. Print it, hang it on the fridge, and watch your child start
            pointing instead of exploding.
          </p>
        </div>
      </main>

      <footer className="border-t border-[#BE8331]/30 bg-[#FDF9F4] px-6 py-10 text-center text-xs leading-relaxed text-[#6B7280]">
        <p className="mx-auto max-w-3xl">
          Our guides are educational content, not medical advice, and are not a
          substitute for care from your child&apos;s healthcare provider. &copy;
          Modern Mom University. Follow{" "}
          <a
            href={INSTAGRAM_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#E4572E] underline decoration-[#E4572E]/40 underline-offset-2 hover:text-[#C9431D]"
          >
            @modernmomuniversity
          </a>
          .
        </p>
      </footer>
    </div>
  );
}
