import { useState } from "react";
import { Example, SentenceActions, useAudio } from "./Audio";
import "../styles/lesson.css";

export default function LessonWarmup({ warmup }) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const { stop } = useAudio();
  const { previous, heading, example, focus, explanation, task, items } =
    warmup;
  const [before, after] = example[0].split(focus);
  const [, stem, options, key, vi, reason] = items[index];
  const correct = choice === key;
  const [left, right] = stem.split("___");
  return (
    <div className="lesson-intro">
      <a href="index.html">← Danh sách bài học</a>
      <div className="grid">
        <section className="panel">
          <div className="label">Ôn lại {previous}</div>
          <h2>{heading}</h2>
          <Example pair={example}>
            {before}
            <strong>{focus}</strong>
            {after}
          </Example>
          <p>{explanation}</p>
        </section>
        <section className="panel lesson-demo">
          <div className="label">Thử sức · Ví dụ bổ sung</div>
          <h3>{task}</h3>
          <div className="actions" role="group" aria-label="Chọn dạng câu">
            {items.map(([name], i) => (
              <button
                key={name}
                className="btn"
                aria-pressed={index === i}
                onClick={() => {
                  stop();
                  setIndex(i);
                  setChoice(null);
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="formula" lang="en">
            {left}
            <strong>{correct ? options[key] : "___"}</strong>
            {right}
          </div>
          <div
            className="actions"
            role="group"
            aria-label="Chọn từ điền vào chỗ trống"
          >
            {options.map((word, i) => (
              <button
                key={word}
                className="btn"
                lang="en"
                aria-pressed={choice === i}
                onClick={() => {
                  stop();
                  setChoice(i);
                }}
              >
                {word}
              </button>
            ))}
          </div>
          <div role="status">
            {choice === null ? (
              <p className="muted">Chọn một từ để hoàn thành câu.</p>
            ) : correct ? (
              <>
                <p>
                  <b className="correct">Đúng rồi! </b>
                  {reason}
                </p>
                <p>{vi}</p>
                <SentenceActions text={stem.replace("___", options[key])} />
              </>
            ) : (
              <p className="incorrect">Thử lại nhé. {reason}</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
