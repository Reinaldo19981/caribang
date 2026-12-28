export function DesignCredit() {
  return (
    <p className="mt-1 text-sm">
      <a
        href="https://studiocreativo.nl"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 text-cream/60"
        aria-label="Design in collaboration with, studiocreativo.nl"
      >
        Design in collaboration with
        <img
          src="/studio-creativo-logo.png"
          alt="Studio Creativo"
          width={1873}
          height={199}
          className="h-3.5 w-auto"
        />
      </a>
    </p>
  );
}
