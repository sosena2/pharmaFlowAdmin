import { Activity, Building2, FileUp, Pill } from "../../components/icons";
import { AdminShell } from "../../components/shells";
import { Badge, Card, PageHeader, SectionTitle, StatCard } from "../../components/ui";

const activities = [
  { type: "Pharmacy Added", name: "Sunrise Pharmacy", date: "May 22, 2026", status: "Completed" },
  { type: "Medicine Added", name: "Amoxicillin", date: "May 22, 2026", status: "Completed" },
  { type: "Prescription Uploaded", name: "Patient Record #2410", date: "May 21, 2026", status: "Pending" },
];

export default function AdminDashboardPage() {
  return (
    <AdminShell title="Dashboard">
      <div className="space-y-6">
        <PageHeader title="Admin Dashboard" subtitle="A calm, clean workspace for the medical network with minimal clutter and quick visibility." />

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total Pharmacies" value="24" icon={Building2} />
          <StatCard title="Medicines" value="1,248" icon={Pill} />
          <StatCard title="Users" value="5,931" icon={Activity} />
          <StatCard title="Prescription Uploads" value="312" icon={FileUp} />
        </section>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 px-5 py-4">
            <SectionTitle title="Recent Activity" subtitle="Simple operational history for quick review." />
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
              <thead className="bg-slate-50/80 text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Activity Type</th>
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                {activities.map((activity) => (
                  <tr key={`${activity.type}-${activity.name}`} className="odd:bg-white even:bg-slate-50/40">
                    <td className="px-5 py-4 font-medium text-slate-900">{activity.type}</td>
                    <td className="px-5 py-4">{activity.name}</td>
                    <td className="px-5 py-4">{activity.date}</td>
                    <td className="px-5 py-4">
                      <Badge tone={activity.status === "Pending" ? "yellow" : "green"}>{activity.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminShell>
  );
}