const DOWNLOAD_URL =
  "https://drive.google.com/file/d/1n-cr77HvVKhLzVEzEBNfGlGSbmSKJ-PN/view?usp=sharing";

const EMBLEM_URL =
  "https://vibe.filesafe.space/1791786433923042602/attachments/1be7a80e-4709-4056-b2ad-21f7dc5a7698.jpg";

const SERIF = "'Cormorant Garamond', Georgia, serif";

export default function ThankYou() {
  return (
    <div className="min-h-screen bg-[#FDF9F4] font-sans text-[#414B56]">
      <div className="flex h-2" aria-hidden="true">
        <span className="flex-1 bg-[#3F6FD1]" />
        <span className="flex-1 bg-[#2FA8B8]" />
        <span className="flex-1 bg-[#F5A623]" />
        <span className="flex-1 bg-[#E4572E]" />
        <span className="flex-1 bg-[#7B4EA8]" />
      </div>

      <main className="mx-auto max-w-[620px] px-6 pb-16 pt-12 text-center">
        <img
          src={EMBLEM_URL}
          alt="Modern Mom University emblem"
          className="mx-auto h-20 w-20 rounded-full bg-white object-cover"
        />

        <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.28em] text-[#8E5F21]">
          Thank you
        </p>

        <h1
          className="mt-3 text-4xl font-bold leading-tight text-[#052845] sm:text-5xl"
          style={{ fontFamily: SERIF }}
        >
          Your ADHD Survival Toolkit is ready.
        </h1>

        <p className="mt-5 text-base leading-relaxed sm:text-lg">
          Download your 90-page guide and 11 printables below. Print the picture
          boards tonight and hang them where the hard moments happen.
        </p>

        <div className="mt-8">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full rounded-[14px] bg-[#E4572E] px-6 py-5 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_6px_0_#C9431D] transition hover:brightness-105 sm:w-auto"
          >
            Download The ADHD Survival Toolkit for Parents PDF
          </a>
        </div>

        <p className="mt-3 text-sm text-[#6B7280]">
          Opens the PDF in a new tab. Save it, print it, and keep it on your
          phone.
        </p>

        <div className="mx-auto mt-10 rounded-[18px] border-2 border-[#FDEDD3] bg-white px-5 py-5 text-left">
          <p className="text-sm leading-relaxed text-[#052845] sm:text-base">
            <span className="font-bold">Added the order bump?</span> You&apos;ll
            get that PDF link sent to your email. Check your inbox, and your
            spam folder, just in case.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl space-y-3 text-left">
          <h2
            className="text-2xl font-bold leading-snug text-[#052845] sm:text-3xl"
            style={{ fontFamily: SERIF }}
          >
            Start with Find It Fast.
          </h2>
          <p className="text-base leading-relaxed sm:text-lg">
            Open the guide tonight, find today&apos;s hardest moment, and try
            one tool tomorrow morning. The Engine Meter is the easiest place to
            start. Print it, hang it on the fridge, and watch your child start
            pointing instead of exploding.
          </p>
        </div>
      </main>

      <footer className="border-t border-[#BE8331]/30 bg-[#FDF9F4] px-6 py-10 text-center text-xs leading-relaxed text-[#6B7280]">
        <p className="mx-auto max-w-3xl">
          The ADHD Survival Toolkit for Parents is educational content, not
          medical advice, and is not a substitute for care from your
          child&apos;s healthcare provider. &copy; Modern Mom University. Follow
          @modernmomuniversity.
        </p>
      </footer>
    </div>
  );
}
