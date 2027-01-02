import { useEffect, useState } from "react";
import "../styles/copy.css";

function copyOffline(text) {
  const previous = document.activeElement;
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.style.cssText = "position:fixed;top:0;left:0;opacity:0";
  document.body.append(field);
  try {
    field.select();
    field.setSelectionRange(0, text.length);
    return document.execCommand("copy");
  } finally {
    field.remove();
    previous?.focus({ preventScroll: true });
  }
}

export default function CopyButton({ text }) {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2200);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else if (!copyOffline(text)) {
        setStatus("error");
        return;
      }
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button
        type="button"
        className="copy-button"
        onClick={copy}
        aria-label={"Copy câu tiếng Anh: " + text}
        aria-live="polite"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {status === "done" ? (
            <path d="m4 12 5 5L20 6" />
          ) : (
            <>
              <rect x="8" y="8" width="13" height="13" rx="2" />
              <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
            </>
          )}
        </svg>
        {status === "done" ? "Đã copy" : "Copy"}
      </button>
      {status === "error" && (
        <small role="alert">
          Không thể sao chép. Hãy chọn câu và sao chép thủ công.
        </small>
      )}
    </>
  );
}
