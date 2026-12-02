"use client";
import { BrandLogo } from "./BrandLogo";
import { PropertyBuildingIcon } from "./PropertyBuildingIcon";
import { ThemeToggle } from "./ThemeToggle";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Delete, Loader2, LockKeyhole, X } from "lucide-react";
import type { Cashier } from "../lib/types";
import { loginCashier } from "../lib/api";
import { applyPropertyTheme, getPropertyTheme, saveSelectedProperty } from "../lib/propertyTheme";

export interface Property {
  id: string;
  name: string;
  primaryColor?: string;
  secondaryColor?: string;
}

interface LoginScreenProps {
  onLogin: (cashier: Cashier) => void;
  properties: Property[];
  propertiesLoading?: boolean;
  propertiesError?: string;
}

export function LoginScreen({
  onLogin,
  properties,
  propertiesLoading = false,
  propertiesError = "",
}: LoginScreenProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedPropertyId, setSelectedPropertyId] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const pinRef = useRef("");
  const submitting = useRef(false);
  const selectedProperty = properties.find((property) => property.id === selectedPropertyId);
  const pinDisabled = step !== 2 || !selectedProperty || propertiesLoading || loading || shaking;

  function clearPin() {
    if (submitting.current) return;
    pinRef.current = "";
    setPin("");
    setError("");
  }

  function handlePropertyChange(property: Property) {
    if (submitting.current || propertiesLoading) return;
    try {
      saveSelectedProperty(property);
      applyPropertyTheme(property);
      setSelectedPropertyId(property.id);
      clearPin();
      setStep(2);
    } catch {
      setError("Unable to select this property. Please try again.");
    }
  }

  function goBack() {
    if (submitting.current) return;
    clearPin();
    setStep(1);
  }

  async function handleKey(key: string) {
    if (pinDisabled || submitting.current || !selectedProperty || pinRef.current.length >= 4) return;
    const next = pinRef.current + key;
    pinRef.current = next;
    setPin(next);
    setError("");
    if (next.length !== 4) return;

    submitting.current = true;
    setLoading(true);
    try {
      const cashier = await loginCashier(next, selectedProperty.id);
      saveSelectedProperty(selectedProperty);
      onLogin(cashier);
    } catch (err) {
      setShaking(true);
      setError(err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")
        ? "Login timed out. Please enter your PIN again."
        : err instanceof Error ? err.message : "Invalid PIN");
      window.setTimeout(() => {
        pinRef.current = "";
        setPin("");
        setShaking(false);
        setLoading(false);
        submitting.current = false;
      }, 500);
    }
  }

  function deleteDigit() {
    if (pinDisabled || submitting.current) return;
    pinRef.current = pinRef.current.slice(0, -1);
    setPin(pinRef.current);
    setError("");
  }

  return (
    <main className="min-h-dvh bg-background px-4 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-md">
        <header className="mb-8 text-center sm:mb-10">
          <div className="mb-5 inline-flex"><BrandLogo size={88} /></div>
          <h1 className="casino-login-wordmark text-[2.3rem] leading-tight text-foreground sm:text-[2.7rem]">
            Casino del Mar
          </h1>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[var(--brand-gold)]/45" aria-hidden="true" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--brand-gold-text)] sm:text-[11px]">
              Player Tracking System
            </p>
            <span className="h-px w-8 bg-[var(--brand-gold)]/45" aria-hidden="true" />
          </div>
        </header>

        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/5" aria-label="Sign in">
          <ol className="grid grid-cols-2 border-b border-border bg-secondary/30 text-xs">
            <li>
              <button type="button" onClick={goBack} disabled={loading} aria-current={step === 1 ? "step" : undefined}
                className={`flex w-full items-center justify-center gap-2.5 px-3 py-4 transition-colors disabled:opacity-60 ${step === 1 ? "text-foreground" : "text-muted-foreground"}`}>
                <span className={`flex size-6 items-center justify-center rounded-full text-[11px] ${step === 1 ? "bg-[var(--brand-gold)] text-[#151b25]" : "border border-border"}`}>
                  {step === 2 ? <Check size={12} aria-hidden="true" /> : "1"}
                </span>
                Property
              </button>
            </li>
            <li>
              <button type="button" disabled={!selectedProperty || loading} onClick={() => { clearPin(); setStep(2); }} aria-current={step === 2 ? "step" : undefined}
                className={`flex w-full items-center justify-center gap-2.5 px-3 py-4 transition-colors disabled:cursor-not-allowed ${step === 2 ? "text-foreground" : "text-muted-foreground"}`}>
                <span className={`flex size-6 items-center justify-center rounded-full text-[11px] ${step === 2 ? "bg-[var(--brand-gold)] text-[#151b25]" : "border border-border"}`}>2</span>
                Cashier PIN
              </button>
            </li>
          </ol>

          <div className="p-5 sm:p-7">
            {step === 1 ? (
              <>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--brand-gold-text)]">Step 1</p>
                <h2 className="text-xl font-semibold">Select your property</h2>
                <p className="mb-5 mt-1.5 text-sm text-muted-foreground">Choose the satellite where you’re working today.</p>
                {propertiesLoading ? (
                  <div role="status" className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
                    <Loader2 size={16} className="animate-spin" /> Loading properties…
                  </div>
                ) : (
                  <ul className="space-y-2.5" aria-label="Available properties">
                    {properties.map((property) => (
                      <li key={property.id}>
                        <button type="button" onClick={() => handlePropertyChange(property)}
                          className={`group flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${selectedPropertyId === property.id ? "border-[var(--brand-gold)] bg-[var(--brand-gold)]/10" : "border-border bg-background/40 hover:border-[var(--brand-gold)]/60 hover:bg-secondary/50"}`}>
                          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--brand-gold)]/25 bg-card">
                            <PropertyBuildingIcon color={getPropertyTheme(property).primary} />
                          </span>
                          <span className="min-w-0 flex-1 break-words text-sm font-medium">{property.name}</span>
                          <ArrowRight size={16} className="shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {propertiesError && <p role="alert" className="mt-3 text-sm text-destructive">{propertiesError}</p>}
                {!propertiesLoading && !propertiesError && properties.length === 0 && (
                  <p className="py-5 text-sm text-muted-foreground">No properties are currently available.</p>
                )}
              </>
            ) : (
              <>
                <div className="mb-5 flex items-start gap-3">
                  <button type="button" onClick={goBack} disabled={loading} aria-label="Change property"
                    className="mt-0.5 rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:bg-secondary disabled:opacity-50">
                    <ArrowLeft size={15} />
                  </button>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--brand-gold-text)]">Step 2</p>
                    <h2 className="mt-1 text-xl font-semibold">Enter your PIN</h2>
                    <p className="mt-1 break-words text-sm text-muted-foreground">{selectedProperty?.name}</p>
                  </div>
                </div>
                <div className="mb-6 flex justify-center gap-4 py-3" role="status" aria-label={`${pin.length} of 4 PIN digits entered`}
                  style={{ animation: shaking ? "shake 0.4s ease" : "none" }}>
                  {[0, 1, 2, 3].map((digit) => (
                    <span key={digit} className={`size-3 rounded-full border transition-colors ${digit < pin.length ? "border-[var(--brand-gold)] bg-[var(--brand-gold)]" : "border-border bg-secondary"}`} />
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2.5" aria-label="PIN keypad">
                  {["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "delete"].map((key) => (
                    <button key={key} type="button" disabled={pinDisabled}
                      onClick={() => key === "clear" ? clearPin() : key === "delete" ? deleteDigit() : void handleKey(key)}
                      aria-label={key === "clear" ? "Clear PIN" : key === "delete" ? "Delete last PIN digit" : key}
                      className="flex h-14 items-center justify-center rounded-xl border border-border bg-secondary/50 text-xl font-medium text-foreground transition-colors hover:border-[var(--brand-gold)]/50 hover:bg-[var(--brand-gold)]/10 active:bg-[var(--brand-gold)]/20 disabled:cursor-not-allowed disabled:opacity-50">
                      {key === "clear" ? <X size={19} /> : key === "delete" ? <Delete size={19} /> : key}
                    </button>
                  ))}
                </div>
                <p role="status" className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  {loading ? <><Loader2 size={13} className="animate-spin" /> Authenticating…</> : <><LockKeyhole size={13} /> Sign in automatically with your fourth digit</>}
                </p>
              </>
            )}
            {error && <p role="alert" className="mt-4 text-center text-sm text-destructive">{error}</p>}
          </div>
        </section>
        <div className="mt-6 text-center">
          <p className="text-xs text-muted-foreground">{step === 1 ? "Select a property to continue" : "Enter your 4-digit cashier PIN"}</p>
          <div className="mx-auto mt-4 max-w-64"><ThemeToggle /></div>
        </div>
      </div>
    </main>
  );
}
