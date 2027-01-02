import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";

export function mount(page) {
  createRoot(document.getElementById("root")).render(page);
}

export function useStored(key, normalize) {
  function read() {
    try {
      return {
        value: normalize(JSON.parse(localStorage.getItem(key))),
        failed: false,
      };
    } catch {
      return { value: normalize(null), failed: true };
    }
  }
  const [state, setState] = useState(read);
  useEffect(() => {
    function sync(event) {
      if (!event.key || event.key === key) setState(read());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [key]);
  function save(value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      setState({ value, failed: false });
    } catch {
      setState({ value, failed: true });
    }
  }
  return [state.value, save, state.failed];
}
