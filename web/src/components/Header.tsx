export function Header() {
  return (
    <header className="border-t-4 border-t-accent">
      <div className="mx-auto flex max-w-5xl items-center gap-2 px-6 py-4">
        <img src="/favicon.svg" alt="" className="size-3.5" />
        <span className="font-semibold text-foreground">Canonizr</span>
      </div>
    </header>
  );
}
