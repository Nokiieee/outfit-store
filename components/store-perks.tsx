import { Code, Shirt, ShieldCheck } from "lucide-react";

// Every line here must stay true: Wearly ships nothing and takes no real
// payments, so there are no shipping or returns promises.
const perks = [
  {
    icon: ShieldCheck,
    title: "Stripe test checkout",
    text: "No real card is ever charged",
  },
  {
    icon: Shirt,
    title: "Developer prints",
    text: "Your languages, tools and commands",
  },
  {
    icon: Code,
    title: "Portfolio project",
    text: "Built with Next.js and Tailwind CSS",
  },
];

/** A row of three short facts about the store, with icons. */
export function StorePerks() {
  return (
    <section aria-label="About shopping here" className="shell py-10 md:py-12">
      <ul className="grid gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
        {perks.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="flex items-center gap-4 sm:justify-center sm:px-6"
          >
            <Icon aria-hidden="true" className="size-7 shrink-0" strokeWidth={1.5} />
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="mt-0.5 text-xs text-ink-soft">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
