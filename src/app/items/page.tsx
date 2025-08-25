import Link from "next/link";
async function fetchItems() {
  const res = await fetch("/api/items", { cache: "no-store" });
  return res.ok ? res.json() : [];
}
export default async function ItemsPage() {
  const items = await fetchItems();
  return (
    <main className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">&#x27;MediTrack Pro’, an enterprise-grade healthcare platform for clinics and hospitals to manage patient records, appointments, prescriptions, and billing in one secure system. The app must support multi-tenant RBAC (Doctor, Nurse, Admin, Patient), HIPAA&#x2F;GDPR compliance (audit logs, data retention, encryption at rest and in transit), and advanced scheduling (calendar sync, waitlist, auto-reminders). Include a real-time dashboard for patient monitoring (vitals, lab results via API integrations), a secure messaging system between patients and staff, telehealth video sessions, and automated insurance claim processing. Architect with Next.js + Tailwind (frontend), Node&#x2F;Express + Prisma + PostgreSQL (backend), Redis (caching), WebRTC (telehealth), and full CI&#x2F;CD (GitHub Actions, Docker, Kubernetes). Add OpenTelemetry for observability, Jest + Playwright tests for coverage, and a polished, responsive UI with accessibility and theme tokens.”: Items</h1>
      <Link className="text-blue-600 underline" href="/items/new">Create New</Link>
      <ul className="divide-y">
        {Array.isArray(items) && items.map((it: any) => (
          <li key={it.id} className="py-3">
            <div className="font-medium">{it.title}</div>
            {it.description && (<p className="text-sm text-gray-600">{it.description}</p>)}
          </li>
        ))}
      </ul>
    </main>
  );
}
