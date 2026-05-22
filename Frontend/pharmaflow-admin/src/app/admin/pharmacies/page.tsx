"use client";

import { useMemo, useState } from "react";
import { Edit3, MoreVertical, Plus, Search, Slash } from "../../../components/icons";
import { AdminShell } from "../../../components/shells";
import { Badge, Button, Card, IconButton, Input, ModalShell, PageHeader, SectionTitle, Textarea } from "../../../components/ui";

const pharmacies = [
  { name: "Sunrise Pharmacy", phone: "+251 911 234 567", location: "Addis Ababa", medicines: 128, status: "Active" },
  { name: "Green Cross", phone: "+251 911 345 678", location: "Bahir Dar", medicines: 84, status: "Inactive" },
  { name: "MediCare Hub", phone: "+251 911 456 789", location: "Hawassa", medicines: 203, status: "Active" },
];

export default function PharmaciesPage() {
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);

  const filtered = useMemo(
    () => pharmacies.filter((pharmacy) => pharmacy.name.toLowerCase().includes(query.toLowerCase()) || pharmacy.location.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <AdminShell title="Pharmacies">
      <div className="space-y-6">
        <PageHeader
          title="Pharmacies"
          subtitle="The most important admin page: clean management, fast search, and simple actions."
          actions={
            <Button onClick={() => setShowModal(true)}>
              <Plus className="h-4 w-4" />
              Add Pharmacy
            </Button>
          }
        />

        <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
          <Card className="flex items-center gap-3 px-4 py-3">
            <Search className="h-4 w-4 text-slate-400" />
            <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pharmacy..." className="border-0 p-0 shadow-none focus:ring-0" />
          </Card>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary">Active</Button>
            <Button variant="ghost">Inactive</Button>
          </div>
        </div>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 px-5 py-4">
            <SectionTitle title="Pharmacy Table" subtitle="Only the essentials: name, location, stock count, status, and actions." />
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
              <thead className="bg-slate-50/80 text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Pharmacy</th>
                  <th className="px-5 py-3 font-medium">Location</th>
                  <th className="px-5 py-3 font-medium">Medicines</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                {filtered.map((pharmacy) => (
                  <tr key={pharmacy.name} className="odd:bg-white even:bg-slate-50/40">
                    <td className="px-5 py-4">
                      <div className="font-medium text-slate-900">{pharmacy.name}</div>
                      <div className="mt-1 text-xs text-slate-500">{pharmacy.phone}</div>
                    </td>
                    <td className="px-5 py-4">{pharmacy.location}</td>
                    <td className="px-5 py-4">{pharmacy.medicines}</td>
                    <td className="px-5 py-4">
                      <Badge tone={pharmacy.status === "Active" ? "green" : "gray"}>{pharmacy.status}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <IconButton icon={Edit3} label={`Edit ${pharmacy.name}`} />
                        <IconButton icon={Slash} label={`Deactivate ${pharmacy.name}`} />
                        <button type="button" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {showModal ? (
        <ModalShell title="Add Pharmacy" description="Keep details simple and quick to complete." onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <Input placeholder="Pharmacy Name" />
            <Input placeholder="Phone Number" />
            <Textarea rows={3} placeholder="Address" />
            <Input placeholder="Email" type="email" />
            <Input placeholder="Password" type="password" />
            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <Button variant="ghost" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button onClick={() => setShowModal(false)}>Create Pharmacy</Button>
            </div>
          </div>
        </ModalShell>
      ) : null}
    </AdminShell>
  );
}