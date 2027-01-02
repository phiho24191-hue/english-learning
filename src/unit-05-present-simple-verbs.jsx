import { useState } from "react";
import { mount } from "./mount";
import { AudioProvider, AudioControls } from "./components/Audio";
import { Tabs } from "./components/Tabs";
import { Quiz, Translations } from "./components/Practice";
import { questions, translations } from "./data/unit05";
import PresentSimple from "./pages/PresentSimple";
import "./styles/articles.css";
import "./styles/unit05.css";

const tabs = {
  overview: "Tổng quan",
  endings: "Thêm -s / -es",
  base: "Giữ nguyên",
  practice: "Bài tập",
  writing: "Dịch câu",
};

function Unit05() {
  const [tab, setTab] = useState("overview");
  return (
    <AudioProvider>
      <header>
        <div>
          <div className="meta">BÀI 5 · GRAMMAR · B1–B2</div>
          <h1>-s, -es hay giữ nguyên?</h1>
          <p>Cách chia động từ thường ở thì hiện tại đơn</p>
        </div>
        <a className="meta" href="index.html">
          ← Danh sách bài học
        </a>
      </header>
      <Tabs items={tabs} tab={tab} select={setTab} />
      <main>
        <div className="soundbar">
          <span className="small muted">
            🔊 Nghe ngay trong trang · Google TTS ưu tiên, giọng thiết bị dự
            phòng.
          </span>
          <div className="actions">
            <AudioControls />
          </div>
        </div>
        <PresentSimple tab={tab} />
        <section id="practice" className="view" hidden={tab !== "practice"}>
          <h2>Bài tập · Chọn dạng động từ</h2>
          <p className="lead">
            Hoàn thành {questions.length} câu ở thì hiện tại đơn. Nộp bài để xem
            điểm, nghe câu đúng và đọc giải thích.
          </p>
          <Quiz questions={questions} />
        </section>
        <section id="writing" className="view" hidden={tab !== "writing"}>
          <h2>Dịch câu · Chia động từ ở hiện tại đơn</h2>
          <Translations
            items={translations}
            instructions="Tự viết câu tiếng Anh trước, sau đó mở đáp án tham khảo để kiểm tra khi nào cần thêm đuôi và khi nào giữ nguyên động từ."
          />
        </section>
      </main>
    </AudioProvider>
  );
}
mount(<Unit05 />);
