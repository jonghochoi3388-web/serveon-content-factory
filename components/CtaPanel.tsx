import CopyButton from "./CopyButton";

export default function CtaPanel({ ctaText }: { ctaText: string }) {
  return (
    <div className="rounded-lg border border-teal-200 bg-teal-50 p-5 shadow-sm">
      <h2 className="mb-3 text-sm font-bold text-teal-800">📋 표준 CTA (생성됨)</h2>
      <p className="whitespace-pre-wrap text-sm leading-6 text-teal-900">{ctaText}</p>
      <div className="mt-3">
        <CopyButton text={ctaText} />
      </div>
    </div>
  );
}
