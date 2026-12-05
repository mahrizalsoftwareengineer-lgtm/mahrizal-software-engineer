"use client";

export function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn btn-primary btn-sm"
    >
      Print / Save PDF
    </button>
  );
}
