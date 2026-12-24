'use client';

import { createPortal } from 'react-dom';

export function ThankYouPopupModal({
  open,
  onClose,
  title = 'Thank You!',
  message = 'Your submission has been received. Our team will reach back to you shortly.',
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}) {
  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
      onClick={onClose}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.9) translateY(8px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes drawTick {
          0% { stroke-dashoffset: 32; }
          100% { stroke-dashoffset: 0; }
        }
      `}</style>
      <div
        className="relative w-full max-w-[440px] rounded-2xl bg-white p-8 text-center shadow-2xl animate-[popIn_0.28s_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path
              d="M5 13l4 4L19 7"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 32,
                strokeDashoffset: 32,
                animation: 'drawTick 0.45s 0.15s ease-out forwards',
              }}
            />
          </svg>
        </div>

        <h3 className="text-xl font-bold text-[#001930]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{message}</p>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-[#F97316] px-8 py-2.5 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
        >
          Done
        </button>
      </div>
    </div>,
    document.body
  );
}
