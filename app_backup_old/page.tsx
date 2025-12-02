"use client"

import { useState } from "react"
import { OnboardingScreen0 } from "@/components/onboarding/screen-0"
import { OnboardingScreen1 } from "@/components/onboarding/screen-1"
import { OnboardingScreen2 } from "@/components/onboarding/screen-2"
import { OnboardingScreen3 } from "@/components/onboarding/screen-3"
import { FeedPage } from "@/components/feed/feed-page"

export default function OnboardingPage() {
  const [currentScreen, setCurrentScreen] = useState(0)
  const [selectedMode, setSelectedMode] = useState<string | null>(null)
  const [selectedFocus, setSelectedFocus] = useState<string | null>(null)
  const [onboardingComplete, setOnboardingComplete] = useState(false)
  const [authMethod, setAuthMethod] = useState<string | null>(null)

  const handleNext = () => {
    if (currentScreen < 3) {
      setCurrentScreen(currentScreen + 1)
    }
  }

  const handleBack = () => {
    if (currentScreen > 0) {
      setCurrentScreen(currentScreen - 1)
    }
  }

  const handleAuthWithEmail = () => {
    setAuthMethod("email")
    setCurrentScreen(1)
  }

  const handleAuthWithGoogle = () => {
    setAuthMethod("google")
    setCurrentScreen(1)
  }

  const handleAuthWithApple = () => {
    setAuthMethod("apple")
    setCurrentScreen(1)
  }

  const handleOnboardingComplete = () => {
    setOnboardingComplete(true)
  }

  if (onboardingComplete) {
    return <FeedPage />
  }

  return (
    <main className="min-h-screen bg-[#050810]">
      {currentScreen === 0 && (
        <OnboardingScreen0
          onContinueWithEmail={handleAuthWithEmail}
          onContinueWithGoogle={handleAuthWithGoogle}
          onContinueWithApple={handleAuthWithApple}
        />
      )}
      {currentScreen === 1 && (
        <OnboardingScreen1
          selectedMode={selectedMode}
          onSelectMode={setSelectedMode}
          onContinue={handleNext}
          onBack={handleBack}
        />
      )}
      {currentScreen === 2 && (
        <OnboardingScreen2
          selectedFocus={selectedFocus}
          onSelectFocus={setSelectedFocus}
          onContinue={handleNext}
          onBack={handleBack}
        />
      )}
      {currentScreen === 3 && (
        <OnboardingScreen3 onBack={handleBack} onComplete={handleOnboardingComplete} authMethod={authMethod} />
      )}
    </main>
  )
}
