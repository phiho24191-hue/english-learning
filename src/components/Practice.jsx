import { useState } from "react";
import { SentenceActions, Example, useAudio } from "./Audio";

function complete(stem, answer) {
  const text = stem
    .replace(/^\d+\s*[·.]\s*/, "")
    .replace(/_{3,}/, answer === "Ø" ? "" : answer)
    .replace(/\s+/g, " ")
    .trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}
export function Quiz({ questions, useSelect = false }) {
  const { stop } = useAudio();
  const [answers, setAnswers] = useState({});
  const [submitted, submit] = useState(false);
  const count = Object.keys(answers).length;
  const score = questions.filter((q, i) => answers[i] === q[2]).length;
  return (
    <form
      id="quizForm"
      onSubmit={(e) => {
        e.preventDefault();
        submit(true);
      }}
    >
      <div className="muted">
        {count}/{questions.length} đã chọn
      </div>
      <div className="progress">
        <div style={{ width: (count / questions.length) * 100 + "%" }} />
      </div>
      {questions.map(
        (
          [stem, options, correct, why, explanationSentence, section, hint],
          i,
        ) => {
          const ok = answers[i] === correct;
          const sentence =
            explanationSentence ?? complete(stem, options[correct]);
          const title = /^\d+\s*[·.]/.test(stem) ? stem : i + 1 + ". " + stem;
          const choose = (e) =>
            setAnswers({ ...answers, [i]: Number(e.target.value) });
          return (
            <article className="question" key={i}>
              {section && <h3>{section}</h3>}
              <fieldset disabled={submitted}>
                <legend lang="en">{title}</legend>
                {hint && <p className="muted">{hint}</p>}
                {useSelect ? (
                  <select
                    required
                    name={"q" + i}
                    aria-label={"Chọn đáp án cho câu " + (i + 1)}
                    value={answers[i] ?? ""}
                    onChange={choose}
                  >
                    <option value="" disabled>
                      Chọn đáp án…
                    </option>
                    {options.map((option, j) => (
                      <option key={option} value={j}>
                        {String.fromCharCode(65 + j)}. {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  options.map((option, j) => (
                    <label key={j} className="choice">
                      <input
                        type="radio"
                        name={"q" + i}
                        value={j}
                        required
                        checked={answers[i] === j}
                        onChange={choose}
                      />
                      <span>
                        {String.fromCharCode(65 + j)}.{" "}
                        {option === "Ø" ? "Ø (không mạo từ)" : option}
                      </span>
                    </label>
                  ))
                )}
              </fieldset>
              {submitted && (
                <div className="feedback">
                  <strong className={ok ? "correct" : "incorrect"}>
                    {ok ? "✓ Chính xác" : "✗ Đáp án: " + options[correct]}
                  </strong>
                  <div>{why}</div>
                  <div lang="en">
                    {sentence} <SentenceActions text={sentence} />
                  </div>
                </div>
              )}
            </article>
          );
        },
      )}
      <div className="actions">
        <button type="submit" className="btn primary" disabled={submitted}>
          Nộp bài
        </button>
        <button
          type="button"
          id="quizReset"
          className="btn"
          onClick={(e) => {
            stop();
            setAnswers({});
            submit(false);
            e.currentTarget.form.scrollIntoView({ block: "start" });
          }}
        >
          Làm lại
        </button>
        <strong id="score" role="status">
          {submitted && "Kết quả: " + score + "/" + questions.length}
        </strong>
      </div>
    </form>
  );
}
export function Translations({
  items,
  instructions = "Viết câu tiếng Anh rồi mở đáp án mẫu để tự đối chiếu.",
}) {
  const [open, setOpen] = useState([]);
  const all = open.length === items.length;
  return (
    <>
      <p className="muted">{instructions}</p>
      {items.map(([vi, en, why], i) => (
        <article key={i} className="panel trans">
          <label htmlFor={"trans" + i}>
            <b>
              {i + 1}. {vi}
            </b>
          </label>
          <textarea
            id={"trans" + i}
            placeholder="Viết câu tiếng Anh của bạn…"
          />
          <details className="answer" open={open.includes(i)}>
            <summary
              onClick={(e) => {
                e.preventDefault();
                setOpen(
                  open.includes(i) ? open.filter((j) => j !== i) : [...open, i],
                );
              }}
            >
              Đáp án tham khảo
            </summary>
            <Example pair={[en, why]} />
          </details>
        </article>
      ))}
      <button
        id="showAll"
        className="btn"
        onClick={() => setOpen(all ? [] : items.map((_, i) => i))}
      >
        {all ? "Ẩn tất cả đáp án" : "Hiện tất cả đáp án"}
      </button>
    </>
  );
}
function Passage({ text }) {
  if (typeof text === "string") {
    return (
      <p lang="en">
        {text} {!text.includes("___") && <SentenceActions text={text} />}
      </p>
    );
  }
  if (Array.isArray(text)) {
    const [headers, ...rows] = text;
    return (
      <table lang="en">
        <thead>
          <tr>
            {headers.map((h) => (
              <th scope="col" key={h}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => (
                <td key={cell}>
                  {cell.split("\n").map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return (
    <details className="reading-document" open>
      <summary lang="en">{text.title}</summary>
      {text.meta.map((line) => (
        <div className="muted" lang="en" key={line}>
          {line}
        </div>
      ))}
      {text.lines.map((line, i) => (
        <Passage key={i} text={line} />
      ))}
    </details>
  );
}
export function Practice({ groups, translations, translationInstructions }) {
  const [paper, setPaper] = useState(0);
  const [mode, setMode] = useState("quiz");
  const { stop } = useAudio();
  const [, passage, questions, settings] = groups[paper];
  return (
    <>
      <h2>Practice test</h2>
      <div className="subtabs">
        {[
          ["quiz", "Trắc nghiệm"],
          ["translation", "Dịch câu"],
        ].map(([id, label]) => (
          <button
            key={id}
            data-ex={id}
            className={"btn " + (mode === id ? "active-sub" : "")}
            onClick={() => {
              stop();
              setMode(id);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div hidden={mode !== "quiz"}>
        {groups.length > 1 && (
          <label>
            Chọn bộ câu hỏi
            <select
              value={paper}
              id="paper"
              onChange={(e) => {
                stop();
                setPaper(Number(e.target.value));
              }}
            >
              {groups.map(([label, , items], i) => (
                <option value={i} key={label}>
                  {label} · {items.length} câu
                </option>
              ))}
            </select>
          </label>
        )}
        {passage.length > 0 && (
          <div className="panel" id="passage">
            {passage.map((text, i) => (
              <Passage key={i} text={text} />
            ))}
          </div>
        )}
        <p className="muted">
          Chọn đáp án phù hợp nhất cho mỗi câu. Nộp bài để xem điểm và giải
          thích.
        </p>
        <Quiz
          key={paper}
          questions={questions}
          useSelect={settings?.useSelect}
        />
      </div>
      <div hidden={mode !== "translation"}>
        <Translations
          items={translations}
          instructions={translationInstructions}
        />
      </div>
    </>
  );
}
