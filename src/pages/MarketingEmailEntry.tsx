import { useState } from "react";
import { ArrowLeft, ArrowRight, Mail, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { SimpleButton } from "@/components/ui/simple-button";
import { isMarketingEmailValid } from "./prototypeMarketing";

/** Presentation only: no email is sent and no upload permission is granted. */
export function MarketingEmailEntry({ onBack }: { onBack: () => void }) {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<"email" | "code">("email");
  const [error, setError] = useState("");

  return (
    <div className="py-2">
      <SimpleButton variant="ghost" size="sm" onClick={step === "email" ? onBack : () => setStep("email")} className="mb-5 -ml-3">
        <ArrowLeft className="mr-2 h-4 w-4" /> {step === "email" ? "Back" : "Change email"}
      </SimpleButton>
      <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-primary">
        {step === "email" ? <Mail className="h-5 w-5" /> : <ShieldCheck className="h-5 w-5" />}
      </span>
      <p className="mb-2 text-xs font-medium text-muted-foreground">{step === "email" ? "1 · Email address" : "2 · Verification code"}</p>
      <h2 className="text-xl font-semibold">{step === "email" ? "Your email, before your papers." : "Confirm your email address."}</h2>
      {step === "email" ? (
        <form className="mt-5 space-y-4" noValidate onSubmit={(event) => {
          event.preventDefault();
          if (!isMarketingEmailValid(email)) {
            setError("Enter a valid email address.");
            return;
          }
          setError("");
          setEmail(email.trim());
          setStep("code");
        }}>
          <p className="text-sm leading-relaxed text-muted-foreground">A one-time email code will confirm this address is yours before you can upload documents.</p>
          <div>
            <label htmlFor="marketing-email" className="mb-2 block text-sm font-medium">Email address</label>
            <Input id="marketing-email" type="email" autoComplete="email" autoFocus value={email} onChange={(event) => { setEmail(event.target.value); setError(""); }} aria-invalid={Boolean(error)} aria-describedby={error ? "marketing-email-error" : undefined} placeholder="you@organisation.com" />
            {error && <p id="marketing-email-error" role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
          </div>
          <SimpleButton type="submit" className="w-full">Continue <ArrowRight className="ml-2 h-4 w-4" /></SimpleButton>
          <p className="text-xs leading-relaxed text-muted-foreground">Page preview only. Your address is not saved and no email is sent.</p>
        </form>
      ) : (
        <div className="mt-5 space-y-4">
          <p className="break-words text-sm text-muted-foreground">Code for <span className="font-medium text-foreground">{email}</span></p>
          <div>
            <label htmlFor="marketing-code" className="mb-2 block text-sm font-medium">Verification code</label>
            <Input id="marketing-code" autoComplete="one-time-code" placeholder="Enter your code" disabled />
          </div>
          <SimpleButton disabled className="w-full">Verify and upload <ArrowRight className="ml-2 h-4 w-4" /></SimpleButton>
          <p role="status" className="text-xs leading-relaxed text-muted-foreground">Email delivery is not connected in this preview. No code has been sent; uploads stay locked.</p>
        </div>
      )}
    </div>
  );
}