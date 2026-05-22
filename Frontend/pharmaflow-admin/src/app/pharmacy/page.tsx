import { FlaskConical, Pill, TriangleAlert } from "../../components/icons";
import { PharmacyShell } from "../../components/shells";
import { Badge, Card, PageHeader, SectionTitle, StatCard } from "../../components/ui";

const medicines = [
  { name: "Paracetamol", price: "120 ETB", stock: 58, availability: "Available" },
  { name: "Amoxicillin", price: "240 ETB", stock: 12, availability: "Low Stock" },
  { name: "Cough Syrup", price: "180 ETB", stock: 0, availability: "Out of Stock" },
];

export default function PharmacyDashboardPage() {
  return (
    <PharmacyShell title="Dashboard">
      <div className="space-y-6">
        <PageHeader title="Pharmacy Dashboard" subtitle="Focused on speed, stock visibility, and quick medicine operations." />

        <section className="grid gap-4 md:grid-cols-3">
          <StatCard title="Total Medicines" value="312" icon={Pill} />
          <StatCard title="Available Medicines" value="284" icon={FlaskConical} />
          <StatCard title="Low Stock" value="18" icon={TriangleAlert} />
        </section>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 px-5 py-4">
            <SectionTitle title="Recent Medicines" subtitle="A quick operational table for the pharmacy team." />
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
              <thead className="bg-slate-50/80 text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Medicine</th>
                  <th className="px-5 py-3 font-medium">Price</th>
                  <th className="px-5 py-3 font-medium">Stock</th>
                  <th className="px-5 py-3 font-medium">Availability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                {medicines.map((medicine) => (
                  <tr key={medicine.name} className="odd:bg-white even:bg-slate-50/40">
                    <td className="px-5 py-4 font-medium text-slate-900">{medicine.name}</td>
                    <td className="px-5 py-4">{medicine.price}</td>
                    <td className="px-5 py-4">{medicine.stock}</td>
                    <td className="px-5 py-4">
                      <Badge tone={medicine.availability === "Available" ? "green" : medicine.availability === "Low Stock" ? "yellow" : "red"}>
                        {medicine.availability}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </PharmacyShell>
  );
}