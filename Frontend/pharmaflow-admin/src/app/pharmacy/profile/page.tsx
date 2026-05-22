import { MapPinned, Phone, Store } from "../../../components/icons";
import { PharmacyShell } from "../../../components/shells";
import { Button, Card, Input, PageHeader, SectionTitle, Textarea } from "../../../components/ui";

export default function PharmacyProfilePage() {
  return (
    <PharmacyShell title="Profile">
      <div className="mx-auto max-w-3xl space-y-6">
        <PageHeader title="Pharmacy Profile" subtitle="Centered and simple, with only the information the team actually needs." />

        <Card className="p-6 md:p-8">
          <div className="space-y-6">
            <SectionTitle title="Profile Details" />
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-slate-700">Pharmacy Name</label>
                <div className="relative">
                  <Store className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                  <Input defaultValue="Sunrise Pharmacy" className="pl-10" />
                </div>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-slate-700">Address</label>
                <Textarea rows={3} defaultValue="Bole, Addis Ababa, Ethiopia" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                  <Input defaultValue="+251 911 234 567" className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Opening Hours</label>
                <Input defaultValue="8:00 AM - 9:00 PM" />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <MapPinned className="h-4 w-4 text-[#16A34A]" />
                Map Preview
              </div>
              <div className="mt-3 rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-sm text-slate-500">Embedded map preview placeholder</div>
            </div>

            <div className="flex justify-end pt-2">
              <Button>Save Changes</Button>
            </div>
          </div>
        </Card>
      </div>
    </PharmacyShell>
  );
}