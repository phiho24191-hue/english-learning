import CopyButton from "./CopyButton";
import { createContext, useContext, useRef, useState, useEffect } from "react";
const AudioContext = createContext(null);
export const useAudio = () => useContext(AudioContext);

function segments(text) {
  const chunks = [];
  for (const word of text.split(/\s+/)) {
    const last = chunks.length - 1;
    if (last < 0 || chunks[last].length + word.length >= 175) chunks.push(word);
    else chunks[last] += " " + word;
  }
  return chunks;
}
function googleUrl(text) {
  return (
    "https://translate.google.com/translate_tts?ie=UTF-8&total=1&idx=0&client=tw-ob&tl=en-US&q=" +
    encodeURIComponent(text) +
    "&textlen=" +
    text.length
  );
}

export function AudioProvider({ children }) {
  const [mode, setMode] = useState("google");
  const [rate, setRate] = useState("1");
  const [status, setStatus] = useState("");
  const active = useRef(null);
  function stop() {
    const job = active.current;
    active.current = null;
    if (job) {
      clearTimeout(job.timer);
      job.player?.pause();
      if (job.speaking) window.speechSynthesis?.cancel();
    }
    setStatus("");
  }
  useEffect(() => {
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, []);
  function speak(text, recording) {
    stop();
    const job = {};
    active.current = job;
    const chunks = recording ? [text] : segments(text);
    function play(i, device) {
      if (job !== active.current) return;
      if (i === chunks.length) {
        stop();
        return;
      }
      const chunk = chunks[i];
      if (device) {
        function error() {
          if (job === active.current)
            setStatus(
              "Không phát được âm thanh. Hãy kiểm tra giọng tiếng Anh trên thiết bị.",
            );
        }
        try {
          const utter = new SpeechSynthesisUtterance(chunk);
          utter.lang = "en-US";
          utter.rate = Number(rate);
          utter.onend = () => play(i + 1, true);
          utter.onerror = error;
          job.speaking = true;
          setStatus(
            recording
              ? "Không phát được MP3 · Đang dùng giọng thiết bị"
              : mode === "google"
                ? "Google TTS không khả dụng · Đang dùng giọng thiết bị"
                : "Đang đọc · Giọng thiết bị",
          );
          window.speechSynthesis.speak(utter);
        } catch {
          error();
        }
        return;
      }
      const player = new Audio();
      job.player = player;
      function fail() {
        if (job !== active.current || job.player !== player) return;
        clearTimeout(job.timer);
        job.player = null;
        player.pause();
        play(i, true);
      }
      job.timer = setTimeout(fail, 6500);
      player.onplaying = () => {
        if (active.current === job && job.player === player) {
          clearTimeout(job.timer);
          setStatus(recording ? "Đang nghe · MP3" : "Đang nghe · Google TTS");
        }
      };
      player.onended = () => {
        if (job.player === player) play(i + 1, false);
      };
      player.onerror = fail;
      player.src = recording || googleUrl(chunk);
      player.playbackRate = Number(rate);
      setStatus("Đang tải phát âm…");
      player.play().catch(fail);
    }
    play(0, !recording && mode === "browser");
  }
  return (
    <AudioContext.Provider
      value={{ speak, stop, mode, rate, setRate, setMode }}
    >
      {children}
      {status && (
        <div className="audio-status audiostatus" role="status">
          <span id="audioMessage">{status}</span>
          <button className="btn" id="stopAudio" onClick={stop}>
            Dừng
          </button>
        </div>
      )}
    </AudioContext.Provider>
  );
}
export function AudioControls() {
  const { mode, setMode, rate, setRate, stop } = useAudio();
  return (
    <>
      <select
        aria-label="Nguồn phát âm"
        id="audioMode"
        value={mode}
        onChange={(e) => {
          stop();
          setMode(e.target.value);
        }}
      >
        <option value="google">Google TTS</option>
        <option value="browser">Giọng thiết bị</option>
      </select>
      <label>
        Tốc độ{" "}
        <select
          id="rate"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        >
          {["0.75", "1", "1.2"].map((v) => (
            <option key={v} value={v}>
              {v}×
            </option>
          ))}
        </select>
      </label>
    </>
  );
}
export function Sound({
  text,
  recording,
  children = "🔊 Nghe",
  id,
  className = "sound",
}) {
  const { speak } = useAudio();
  return (
    <button
      id={id}
      type="button"
      className={className}
      data-say={text}
      aria-label={"Nghe " + text}
      onClick={() => speak(text, recording)}
    >
      {children}
      {recording && " MP3"}
    </button>
  );
}
export function SentenceActions({ text, ...props }) {
  return (
    <span className="sentence-actions">
      <Sound text={text} {...props} />
      <CopyButton key={text} text={text} />
    </span>
  );
}

export function Example({ pair: [en, vi, recording], work = false, children }) {
  return (
    <div className={"ex example" + (work ? " work" : "")}>
      {work && <div className="label">Bổ sung · Workplace English</div>}
      <div className="en" lang="en">
        {children ?? en}
      </div>
      {vi && <div className="vi">{vi}</div>}
      <SentenceActions text={en} recording={recording} />
    </div>
  );
}
