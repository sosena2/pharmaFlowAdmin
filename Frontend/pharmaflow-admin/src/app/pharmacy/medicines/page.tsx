"use client";

import { useMemo, useState } from "react";
import { Edit3, PackageOpen, Plus, Search, Trash2 } from "../../../components/icons";
import { PharmacyShell } from "../../../components/shells";
import { Badge, Button, Card, IconButton, Input, ModalShell, PageHeader, SectionTitle } from "../../../components/ui";

const initialMedicines = [
  { name: "Paracetamol", generic: "Acetaminophen", price: 120, stock: 58, availability: "Available" },
  { name: "Amoxicillin", generic: "Amoxicillin Trihydrate", price: 240, stock: 12, availability: "Low Stock" },
  { name: "Cough Syrup", generic: "Ambroxol", price: 180, stock: 0, availability: "Out of Stock" },
];

export default function MedicinesPage() {
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);

  const medicines = useMemo(
    () => initialMedicines.filter((medicine) => medicine.name.toLowerCase().includes(query.toLowerCase()) || medicine.generic.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  const isEmpty = medicines.length === 0;

  return (
    <PharmacyShell title="Medicines">
      <div className="space-y-6">
        <PageHeader
          title="My Medicines"
          subtitle="Designed for speed: quick search, tiny modal, and clear stock status."
          actions={
            <Button onClick={() => setShowModal(true)}>
              <Plus className="h-4 w-4" />
              Add Medicine
            </Button>
          }
        />

        <Card className="flex items-center gap-3 px-4 py-3">
          <Search className="h-4 w-4 text-slate-400" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search medicine..." className="border-0 p-0 shadow-none focus:ring-0" />
        </Card>

        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 px-5 py-4">
            <SectionTitle title="Medicines Table" subtitle="The main work area for daily stock management." />
          </div>

          {isEmpty ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="rounded-3xl bg-[#F0FDF4] p-5 text-[#16A34A]">
                <PackageOpen className="h-10 w-10" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">No medicines found</h3>
              <p className="mt-2 max-w-md text-sm text-slate-500">Start with a simple medicine entry and keep the workflow under ten seconds.</p>
              <Button className="mt-6" onClick={() => setShowModal(true)}>
                Add Your First Medicine
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
                <thead className="bg-slate-50/80 text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Medicine</th>
                    <th className="px-5 py-3 font-medium">Price</th>
                    <th className="px-5 py-3 font-medium">Stock</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                  {medicines.map((medicine) => (
                    <tr key={medicine.name} className="odd:bg-white even:bg-slate-50/40">
                      <td className="px-5 py-4">
                        <div className="font-medium text-slate-900">{medicine.name}</div>
                        <div className="mt-1 text-xs text-slate-500">{medicine.generic}</div>
                      </td>
                      <td className="px-5 py-4">{medicine.price} ETB</td>
                      <td className="px-5 py-4">{medicine.stock}</td>
                      <td className="px-5 py-4">
                        <Badge tone={medicine.availability === "Available" ? "green" : medicine.availability === "Low Stock" ? "yellow" : "red"}>{medicine.availability}</Badge>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <IconButton icon={Edit3} label={`Edit ${medicine.name}`} />
                          <IconButton icon={Trash2} label={`Delete ${medicine.name}`} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {showModal ? (
        <ModalShell title="Add Medicine" description="Super simple entry flow for pharmacy teams." onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <Input placeholder="Medicine Name" />
            <Input placeholder="Price" />
            <Input placeholder="Stock" />
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Availability</label>
              <select className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#22C55E] focus:ring-4 focus:ring-[#DCFCE7]">
                <option>Available</option>
                <option>Low Stock</option>
                <option>Out of Stock</option>
              </select>
            </div>
            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <Button variant="ghost" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button onClick={() => setShowModal(false)}>Save Medicine</Button>
            </div>
          </div>
        </ModalShell>
      ) : null}
    </PharmacyShell>
  );
}