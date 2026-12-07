export function Holding() {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col items-start gap-10 px-6 py-16 sm:flex-row sm:items-center sm:gap-14">
      <img
        src="/logo.webp"
        alt="Canonizr logo"
        width={256}
        height={256}
        className="size-32 shrink-0 rounded-2xl shadow-lg sm:size-44"
      />
      <div>
        <h1
          className="font-semibold tracking-tight"
          style={{ fontSize: "clamp(1.75rem, 1rem + 2.5vw, 2.75rem)" }}
        >
          Canonizr is <span className="text-accent">paused</span>
        </h1>
        <p className="mt-4 max-w-md text-base text-muted leading-relaxed">
          The Canonizr document extraction service is not currently available.
          We hope to have an update for you soon.
        </p>
        <p className="mt-4 max-w-md text-base text-muted leading-relaxed">
          Canonizr is open source, so you can run it yourself.{" "}
          <a
            href="https://github.com/HealthDataAvatar/canonizr-hda"
            className="font-medium text-accent underline underline-offset-4 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            View the code on GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
