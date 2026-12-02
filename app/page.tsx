// A placeholder until the home page is built in the next step.
export default function Home() {
  return (
    // Built in whole bars: one bar of space, the heading (one bar on
    // phones, two on wider screens), one bar for the line below it, then
    // space so the page always ends on a plain-paper bar.
    <section className="px-5 pt-band pb-[calc(var(--spacing-band)*2)] md:px-10 md:pb-band">
      <h1 className="max-w-[16ch] text-[2.25rem] leading-[2.25rem] font-black tracking-[-0.02em] font-stretch-condensed text-balance md:text-[4rem] md:leading-band">
        Clothes for people who write code.
      </h1>
      <p className="flex min-h-band max-w-[48ch] items-center text-[1.0625rem] leading-line text-ink-soft">
        The full storefront is being built. Two shirts are on file so far.
      </p>
    </section>
  );
}
