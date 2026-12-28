export function DesignCredit() {
  return (
    <p className="mt-1 text-sm">
      <a
        href="https://studiocreativo.nl"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 text-cream/60"
        aria-label="Design in collaboration with, studiocreativo.nl"
      >
        Design in collaboration with
        <img
          src="/studio-creativo-logo.png"
          alt=""
          width={216}
          height={156}
          className="h-4 w-auto"
        />
      </a>
    </p>
  );
}
