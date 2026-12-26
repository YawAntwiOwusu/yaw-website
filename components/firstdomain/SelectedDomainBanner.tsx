"use client";

interface SelectedDomainBannerProps {
  domain: string;
  step: number;
  reviewStepIndex: number;
}

export function SelectedDomainBanner({
  domain,
  step,
  reviewStepIndex,
}: SelectedDomainBannerProps) {
  if (!domain.trim() || step === reviewStepIndex) return null;

  return (
    <p className="mb-6 rounded-lg border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm text-indigo-900">
      Selected domain:{" "}
      <strong className="font-mono">{domain}</strong>
      {" · "}
      You can change this on Review
    </p>
  );
}
