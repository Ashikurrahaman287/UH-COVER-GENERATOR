"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

  async function requestOtp() {
    setBusy(true);
    setMessage(null);
    try {
      const response = await fetch("/api/admin/auth/otp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const result = await response.json() as { success: boolean; message: string };
      if (!response.ok || !result.success) throw new Error(result.message);
      setOtpSent(true);
      setMessage({ type: "success", text: "A verification code was requested for the authorized email." });
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : "Network error. Please try again." });
    } finally { setBusy(false); }
  }

  async function verifyOtp(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const response = await fetch("/api/admin/auth/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, token }) });
      const result = await response.json() as { success: boolean; message: string };
      if (!response.ok || !result.success) throw new Error(result.message);
      router.push("/ashik-loves-jannat/dashboard/");
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : "Network error. Please try again." });
    } finally { setBusy(false); }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#f4f8fc] px-4 py-10">
      <section className="w-full max-w-md rounded-lg border border-[#dbe6f2] bg-white p-6 shadow-sm sm:p-8" aria-labelledby="admin-login-title">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0756a5]">Undergraduate Hub</p>
        <h1 id="admin-login-title" className="mt-3 text-3xl font-bold text-[#172b45]">Admin Portal</h1>
        <p className="mt-3 text-sm leading-6 text-[#64748b]">Secure administrator access. Enter an authorized email address to receive a one-time verification code.</p>

        {!otpSent ? (
          <form className="mt-7 space-y-4" onSubmit={(event) => { event.preventDefault(); void requestOtp(); }}>
            <div><label htmlFor="admin-email" className="text-sm font-semibold text-[#172b45]">Authorized email</label><input id="admin-email" type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 min-h-11 w-full rounded-md border border-[#dbe3ee] px-3 text-sm outline-none focus:border-[#0756a5]" /></div>
            <button type="submit" disabled={busy} className="min-h-11 w-full rounded-md bg-[#0756a5] px-4 text-sm font-semibold text-white disabled:opacity-60">{busy ? "Sending…" : "Send OTP"}</button>
          </form>
        ) : (
          <form className="mt-7 space-y-4" onSubmit={verifyOtp}>
            <p className="rounded-md bg-[#edf5fc] px-3 py-2 text-xs text-[#0756a5]">Code requested for {email.trim().toLowerCase().replace(/(^[^@]).*(@.*$)/, "$1•••$2")}</p>
            <div><label htmlFor="admin-otp" className="text-sm font-semibold text-[#172b45]">One-time code</label><input id="admin-otp" inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{6}" maxLength={6} value={token} onChange={(event) => setToken(event.target.value.replace(/\D/g, ""))} className="mt-2 min-h-11 w-full rounded-md border border-[#dbe3ee] px-3 text-center text-lg tracking-[0.35em] outline-none focus:border-[#0756a5]" /></div>
            <button type="submit" disabled={busy} className="min-h-11 w-full rounded-md bg-[#0756a5] px-4 text-sm font-semibold text-white disabled:opacity-60">{busy ? "Verifying…" : "Verify OTP"}</button>
            <button type="button" disabled={busy} onClick={() => void requestOtp()} className="min-h-11 w-full rounded-md border border-[#dbe3ee] px-4 text-sm font-semibold text-[#0756a5]">Resend OTP</button>
          </form>
        )}
        {message ? <p role="status" className={`mt-4 rounded-md px-3 py-2 text-sm ${message.type === "success" ? "bg-[#ecfdf3] text-[#16a34a]" : "bg-[#fff1f2] text-[#dc2626]"}`}>{message.text}</p> : null}
        <Link href="/" className="mt-6 block text-center text-sm font-semibold text-[#0756a5]">Back to public website</Link>
      </section>
    </main>
  );
}
