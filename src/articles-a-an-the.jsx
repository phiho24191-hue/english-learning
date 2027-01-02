import { mount } from "./mount";
import { useState } from "react";
import { opts, qs, ts } from "./data/articles";
import ArticleRules from "./pages/ArticleRules";
import { AudioProvider, AudioControls } from "./components/Audio";
import { Tabs } from "./components/Tabs";
import { Quiz, Translations } from "./components/Practice";
import "./styles/articles.css";
const questions = qs.map(([stem, key, why]) => [stem, opts, key, why]);
const items = {
  overview: "Tổng quan",
  the: "Dùng THE",
  zero: "Không dùng THE",
  practice: "Bài tập",
  writing: "Dịch câu",
};
function Articles() {
  const [tab, setTab] = useState("overview");
  return (
    <AudioProvider>
      <header>
        <div>
          <div className="meta">GRAMMAR · B1–B2</div>
          <h1>A, An, The &amp; Ø</h1>
          <p>Khi nào dùng mạo từ trong tiếng Anh?</p>
        </div>
        <div className="meta">Business English</div>
      </header>
      <Tabs items={items} tab={tab} select={setTab} />
      <main>
        <div className="soundbar">
          <span className="small muted">
            🔊 Google TTS ưu tiên, giọng thiết bị dự phòng.
          </span>
          <div className="actions">
            <AudioControls />
          </div>
        </div>
        <ArticleRules tab={tab} />
        <section id="practice" hidden={tab !== "practice"}>
          <h2>Practice · Articles</h2>
          <p className="lead">
            Chọn a, an, the hoặc Ø (không dùng mạo từ). Đáp án được tự chấm và
            giải thích sau khi nộp.
          </p>
          <Quiz questions={questions} />
        </section>
        <section id="writing" hidden={tab !== "writing"}>
          <h2>Dịch câu · Workplace English</h2>
          <Translations items={ts} />
        </section>
      </main>
    </AudioProvider>
  );
}
mount(<Articles />);
