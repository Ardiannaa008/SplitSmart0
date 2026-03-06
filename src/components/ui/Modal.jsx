import { useEffect } from "react";

/**
 * Modal
 * A reusable overlay wrapper. Close on Escape key or backdrop click.
 *
 * Props:
 *  - open    {boolean}  — whether the modal is visible
 *  - onClose {function} — called when user dismisses
 *  - children           — modal content
 */
export default function Modal({ open, onClose, children }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box fade-up">
        {children}
      </div>
    </div>
  );
}
