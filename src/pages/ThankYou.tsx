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

export default function ThankYou() {
  return (
    <div className="min-h-screen bg-[#FDF9F4] font-sans text-[#414B56]">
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
          className="mx-auto h-20 w-auto"
        />

        <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.28em] text-[#8E5F21]">
          Thank you
        </p>

        <h1
          className="mt-3 text-4xl font-bold leading-tight text-[#052845] sm:text-5xl"
          style={{ fontFamily: SERIF }}
        >
          Your toolkit is on its way to your inbox.
        </h1>

        <p className="mt-5 text-base leading-relaxed text-[#414B56] sm:text-lg">
          We just emailed your{" "}
          <strong className="text-[#052845]">
            ADHD Survival Toolkit for Parents
          </strong>{" "}
          PDF straight to you. It's on its way right now — keep an eye on your
          inbox.
        </p>

        {/* Email delivery section */}
        <div className="mt-10 rounded-[20px] border-2 border-[#FDEDD3] bg-white px-6 py-8 text-left shadow-sm sm:px-8">
          <h2
            className="text-2xl font-bold leading-snug text-[#052845] sm:text-3xl"
            style={{ fontFamily: SERIF }}
          >
            Can't find it? Here's where to look.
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
                <span className="font-bold text-[#052845]">Your inbox</span> —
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
                  Your Promotions tab
                </span>{" "}
                — Gmail sometimes files our emails here. Drag it to your main
                inbox so future emails land where you'll see them.
              </p>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#7B4EA8] text-sm font-bold text-white">
                3
              </span>
              <p className="text-base leading-relaxed text-[#414B56]">
                <span className="font-bold text-[#052845]">
                  Your Spam folder
                </span>{" "}
                — if it landed here, mark it as <em>"Not spam"</em> so we can
                reach you next time.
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
            tonight. Come say hi — we're @modernmomuniversity.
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
                  allowTransparency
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
            Open the guide tonight, find today's hardest moment, and try one
            tool tomorrow morning. The Engine Meter is the easiest place to
            start. Print it, hang it on the fridge, and watch your child start
            pointing instead of exploding.
          </p>
        </div>
      </main>

      <footer className="border-t border-[#BE8331]/30 bg-[#FDF9F4] px-6 py-10 text-center text-xs leading-relaxed text-[#6B7280]">
        <p className="mx-auto max-w-3xl">
          The ADHD Survival Toolkit for Parents is educational content, not
          medical advice, and is not a substitute for care from your child's
          healthcare provider. &copy; Modern Mom University. Follow{" "}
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
