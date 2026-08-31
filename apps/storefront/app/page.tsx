import { Button } from "@bommastock/ui";

const categories = [
  "Devotional Artwork",
  "Digital Wall Art",
  "Festival Artwork",
  "Traditional Indian Art",
  "Backgrounds",
  "AI-Generated Art",
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-16">
      <header className="flex items-center justify-between">
        <span className="text-lg font-semibold tracking-tight">Bommastock</span>
        <nav className="flex items-center gap-3">
          <Button variant="secondary">Sign in</Button>
          <Button>Browse gallery</Button>
        </nav>
      </header>

      <section className="mt-24 max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-widest text-neutral-500">
          Storefront
        </p>
        <h1 className="mt-4 text-5xl font-semibold leading-tight tracking-tight">
          Premium Indian cultural &amp; devotional digital art.
        </h1>
        <p className="mt-6 text-lg text-neutral-600">
          Discover, preview, and license high-resolution artwork. Watermarked previews keep every
          master secure until purchase.
        </p>
        <div className="mt-8 flex gap-3">
          <Button>Explore artwork</Button>
          <Button variant="secondary">View licenses</Button>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-500">
          Categories
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {categories.map((category) => (
            <li
              key={category}
              className="rounded-xl border border-neutral-200 px-4 py-6 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-900"
            >
              {category}
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-auto pt-24 text-sm text-neutral-500">
        Bommastock storefront · development scaffold
      </footer>
    </main>
  );
}
