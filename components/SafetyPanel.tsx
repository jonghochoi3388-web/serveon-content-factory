import { SafetyFlag } from "@/lib/types";

export default function SafetyPanel({ flags }: { flags: SafetyFlag[] }) {
  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 shadow-sm">
      <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-amber-800">
        ⚠ 안전 검수 결과
      </h2>

      {flags.length === 0 ? (
        <p className="text-sm text-amber-700">발견된 위험 표현이 없습니다.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {flags.map((flag, i) => (
            <li key={i} className="rounded-md border border-red-200 bg-red-50 p-3 text-sm">
              <p className="font-semibold text-red-700">원문: {flag.phrase}</p>
              <p className="mt-1 text-red-600">대체 제안: {flag.suggestion}</p>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 border-t border-amber-200 pt-3 text-xs font-medium text-amber-800">
        이 결과는 AI 초안이며 발행 전 담당자 검수가 필요합니다.
      </p>
    </div>
  );
}
