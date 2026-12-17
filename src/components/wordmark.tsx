/** "idey" with the tittle of the i in violet. Scales with the font size. */
export function Wordmark() {
  return (
    <span className="relative inline-block text-[26px] leading-none font-semibold tracking-[-0.045em]">
      <span className="sr-only">Idey</span>
      <span aria-hidden="true">
        <span className="relative">
          ı
          <span className="absolute top-[0.12em] left-1/2 size-[0.2em] -translate-x-[40%] rounded-pill bg-violet" />
        </span>
        dey
      </span>
    </span>
  );
}
