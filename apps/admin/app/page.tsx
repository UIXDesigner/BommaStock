import { Button } from "@bommastock/ui";

const modules = [
  { title: "Assets", description: "Upload masters, track processing, publish or archive." },
  { title: "Licenses", description: "Manage license-based, GST-inclusive pricing." },
  { title: "Orders", description: "Review orders, payments, and refunds." },
  { title: "Customers", description: "Manage customer accounts and access." },
  { title: "Downloads", description: "Audit secure master download records." },
  { title: "Audit log", description: "Track administrative mutations." },
];

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <header className="flex items-center justify-between border-b border-neutral-200 pb-6">
        <div>
          <span className="text-lg font-semibold tracking-tight">Bommastock Admin</span>
          <p className="mt-1 text-sm text-neutral-500">Provisioned administrators only</p>
        </div>
        <Button variant="secondary">Sign out</Button>
      </header>

      <section className="mt-10">
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-2 text-neutral-600">
          Manage the catalog, image processing, pricing, and orders.
        </p>
        <div className="mt-6">
          <Button>Upload master image</Button>
        </div>
      </section>

      <section className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((module) => (
          <article
            key={module.title}
            className="rounded-2xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-sm"
          >
            <h2 className="text-base font-semibold">{module.title}</h2>
            <p className="mt-2 text-sm text-neutral-600">{module.description}</p>
          </article>
        ))}
      </section>

      <footer className="mt-16 text-sm text-neutral-500">
        Bommastock admin · development scaffold
      </footer>
    </div>
  );
}
