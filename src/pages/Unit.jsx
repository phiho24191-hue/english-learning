import { useState } from "react";
import { useStored } from "../mount";
import {
  AudioProvider,
  Sound,
  SentenceActions,
  Example,
} from "../components/Audio";
import { Vocabulary, Flashcards } from "../components/Vocabulary";
import { Practice } from "../components/Practice";
import { Tabs } from "../components/Tabs";
import "../styles/unit.css";

const tabs = {
  vocab: "Từ vựng",
  flashcards: "Flashcards",
  grammar: "Ngữ pháp",
  practice: "Bài tập",
  speaking: "Speaking",
};
function Grammar({ data, children }) {
  return (
    <>
      <h2>
        {data.id === "02" ? "Grammar · Tenses" : data.title.split(" · ")[1]}
      </h2>
      <p className="muted">{data.intro}</p>
      <div id="grammarGrid" className="grid">
        {data.grammar.map(([title, formula, rule, ...examples]) => (
          <article className="panel" key={title}>
            <h3>{title}</h3>
            <div className="formula">{formula}</div>
            <p>{rule}</p>
            {examples.map((pair) => (
              <Example key={pair[0]} pair={pair} />
            ))}
          </article>
        ))}
      </div>
      {children}
    </>
  );
}
function Speaking({ data }) {
  return (
    <>
      <h2>Speaking · {data.topic}</h2>
      <div className="panel">
        <h3>Reading &amp; Shadowing · Bổ sung</h3>
        <p className="muted">
          Nghe cả đoạn không nhìn chữ. Nghe lại từng câu ở 0.75×, bắt chước
          trọng âm rồi thu âm và so sánh ở 1×.
        </p>
        <div id="reading" className="reading">
          {data.speech.map((pair) => (
            <Example key={pair[0]} pair={pair} />
          ))}
        </div>
        <Sound
          id="readAll"
          className="btn primary"
          text={data.speech.map((pair) => pair[0]).join(" ")}
        >
          🔊 Nghe cả đoạn
        </Sound>
      </div>
      <div className="panel spaced">
        <h3>Discussion Questions</h3>
        <p className="muted">Trả lời mỗi câu 30–60 giây, sử dụng từ vừa học.</p>
        <ol id="discussion" className="speaking-list">
          {data.discussion.map((q) => (
            <li lang="en" key={q}>
              {q} <SentenceActions text={q} />
            </li>
          ))}
        </ol>
      </div>
      <div className="panel spaced">
        <h3>Kế hoạch ôn tập 60 phút</h3>
        <table>
          <tbody>
            <tr>
              <td>Từ vựng</td>
              <td>20 phút</td>
              <td>Học cụm từ và phát âm</td>
            </tr>
            <tr>
              <td>Ngữ pháp</td>
              <td>10 phút</td>
              <td>
                {data.review ??
                  {
                    "02": "Ôn thì và câu bị động",
                    "03": "Ôn to V và V-ing",
                    "04": "Ôn phủ định và song song",
                  }[data.id]}
              </td>
            </tr>
            <tr>
              <td>Writing</td>
              <td>15 phút</td>
              <td>Trắc nghiệm và dịch câu</td>
            </tr>
            <tr>
              <td>Speaking</td>
              <td>15 phút</td>
              <td>Shadowing và trả lời câu hỏi</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
export default function Unit({ data, children, introduction }) {
  const [tab, setTab] = useState("vocab");
  const [learned, save, failed] = useStored(
    "unit" + data.id + "-known-v1",
    (saved) =>
      Array.isArray(saved)
        ? [
            ...new Set(
              saved.filter(
                (i) => Number.isInteger(i) && i >= 0 && i < data.words.length,
              ),
            ),
          ]
        : [],
  );
  function toggle(i) {
    save(
      learned.includes(i) ? learned.filter((x) => x !== i) : [...learned, i],
    );
  }
  return (
    <AudioProvider>
      <header>
        <div>
          <h1>{data.title}</h1>
          <p>Vocabulary · Business English · B1–B2</p>
        </div>
        <div className="stat">
          <strong id="headerCount">
            {learned.length}/{data.words.length}
          </strong>
          từ đã thuộc
        </div>
      </header>
      <Tabs items={tabs} tab={tab} select={setTab} />
      <main>
        {failed && (
          <p role="status">Không thể lưu tiến độ trên trình duyệt này.</p>
        )}
        <section className="screen" id="vocab" hidden={tab !== "vocab"}>
          {introduction}
          <Vocabulary data={data} learned={learned} toggle={toggle} />
        </section>
        <section
          className="screen"
          id="flashcards"
          hidden={tab !== "flashcards"}
        >
          <Flashcards
            data={data}
            learned={learned}
            toggle={toggle}
            reset={() => save([])}
          />
        </section>
        <section className="screen" id="grammar" hidden={tab !== "grammar"}>
          <Grammar data={data}>{children}</Grammar>
        </section>
        <section className="screen" id="practice" hidden={tab !== "practice"}>
          <Practice
            groups={data.groups}
            translations={data.translations}
            translationInstructions={data.translationInstructions}
          />
        </section>
        <section className="screen" id="speaking" hidden={tab !== "speaking"}>
          <Speaking data={data} />
        </section>
      </main>
    </AudioProvider>
  );
}
