import Link from "next/link";
import { Building2, Lock, Store } from "../../../components/icons";
import { Button, Card, Input } from "../../../components/ui";

export default function PharmacyLoginPage() {
  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <Card className="w-full max-w-md p-8">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#22C55E] text-white shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
              <Store className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-2xl font-semibold text-slate-900">PharmaFlow</h1>
            <p className="mt-1 text-sm text-slate-500">Pharmacy Portal</p>
          </div>

          <form className="mt-8 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Pharmacy Name</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                <Input placeholder="Sunrise Pharmacy" className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                <Input type="password" placeholder="Enter your password" className="pl-10" />
              </div>
            </div>
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">Fast access for pharmacy teams</p>
          <p className="mt-4 text-center text-sm text-slate-500">
            <Link href="/" className="font-medium text-[#15803D] hover:text-[#166534]">
              Back to home
            </Link>
          </p>
        </Card>
      </div>
    </main>
  );
}