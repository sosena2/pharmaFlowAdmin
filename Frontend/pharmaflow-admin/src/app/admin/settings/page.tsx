import { LogOut, Lock, UserRound } from "../../../components/icons";
import { AdminShell } from "../../../components/shells";
import { Button, Card, Input, PageHeader, SectionTitle } from "../../../components/ui";

export default function AdminSettingsPage() {
  return (
    <AdminShell title="Settings">
      <div className="mx-auto max-w-3xl space-y-6">
        <PageHeader title="Profile Settings" subtitle="Minimal admin settings with a calm, centered layout." />

        <Card className="p-6 md:p-8">
          <div className="space-y-6">
            <SectionTitle title="Profile Info" />
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-slate-700">Admin Name</label>
                <div className="relative">
                  <UserRound className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                  <Input defaultValue="Admin User" className="pl-10" />
                </div>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-slate-700">Email</label>
                <Input defaultValue="admin@pharmaflow.com" />
              </div>
            </div>

            <SectionTitle title="Change Password" />
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-slate-700">Current Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                  <Input type="password" className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">New Password</label>
                <Input type="password" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Confirm Password</label>
                <Input type="password" />
              </div>
            </div>

            <div className="flex flex-wrap justify-between gap-3 pt-2">
              <Button variant="danger">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
              <Button>Save Changes</Button>
            </div>
          </div>
        </Card>
      </div>
    </AdminShell>
  );
}