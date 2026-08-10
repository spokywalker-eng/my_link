"use client";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 rounded-xl bg-[#191f28] px-5 py-3 text-sm font-semibold text-white shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-200">
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#3182f6] text-[0.7rem] font-black text-white">
        ✓
      </div>
      <span>{message}</span>
    </div>
  );
}
