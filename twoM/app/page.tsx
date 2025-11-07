"use client"

import { useState } from "react"
import { OnboardingFlow } from "@/components/onboarding-flow"
import { AuthFlow } from "@/components/auth-flow"
import { AppShell } from "@/components/app-shell"

export default function Home() {
  const [step, setStep] = useState<"onboarding" | "auth" | "app">("onboarding")
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  if (step === "onboarding") {
    return <OnboardingFlow onComplete={() => setStep("auth")} />
  }

  if (step === "auth") {
    return (
      <AuthFlow
        onComplete={() => {
          setIsAuthenticated(true)
          setStep("app")
        }}
      />
    )
  }

  return <AppShell />
}
