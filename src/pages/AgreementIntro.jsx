import { useState } from "react";
import { Example, SentenceActions, useAudio } from "../components/Audio";
import { subjectPairs } from "../data/unit06";

export default function AgreementIntro() {
  const [pair, setPair] = useState(0);
  const [plural, setPlural] = useState(1);
  const [answer, setAnswer] = useState(null);
  const { stop } = useAudio();
  const forms = subjectPairs[pair];
  const [subject, modifier, verb, end, vi] = forms[plural];
  const sentence = [subject, modifier, verb, end].join(" ");
  const correct = answer === verb;

  function change(pairIndex, number) {
    stop();
    setPair(pairIndex);
    setPlural(number);
    setAnswer(null);
  }
  return (
    <div className="lesson-intro">
      <a href="index.html">← Danh sách bài học</a>
      <div className="grid">
        <section className="panel">
          <div className="label">Giáo trình · Trang 55–64</div>
          <h2>Động từ đi với từ nào?</h2>
          <p>Ở Unit 05 · Hiện tại đơn, bạn đã gặp câu sau.</p>
          <Example
            pair={["The list of bugs looks long.", "Danh sách lỗi có vẻ dài."]}
          >
            <strong>The list</strong> of bugs <strong>looks</strong> long.
          </Example>
          <p>
            Thử bỏ <i>of bugs</i>. Còn lại một <b>danh sách</b>, nên <b>look</b>{" "}
            thêm <b>-s</b>. Số lượng lỗi không quyết định dạng động từ.
          </p>
          <details>
            <summary>Gặp lại Unit 05 · Comparisons</summary>
            <Example
              pair={[
                "Diversifying the range of articles has helped attract new readers.",
                "Đa dạng hóa chủ đề bài viết đã giúp thu hút độc giả mới.",
              ]}
            />
            <p>
              Cả cụm bắt đầu bằng <b>Diversifying</b> chỉ một hoạt động nên dùng{" "}
              <b>has</b>, dù từ ngay trước nó là <i>articles</i>.
            </p>
          </details>
        </section>
        <section className="panel lesson-demo">
          <div className="label">Thử sức · Biến thể bổ sung</div>
          <h3>Đổi chủ ngữ, chọn động từ</h3>
          <div className="actions" role="group" aria-label="Chọn cụm danh từ">
            {subjectPairs.map((item, i) => (
              <button
                key={item[0][0]}
                className="btn"
                aria-pressed={pair === i}
                onClick={() => change(i, plural)}
              >
                {item[0][0].slice(4)}
              </button>
            ))}
          </div>
          <div className="actions" role="group" aria-label="Số của chủ ngữ">
            {["Số ít", "Số nhiều"].map((label, i) => (
              <button
                key={label}
                className="btn"
                aria-pressed={plural === i}
                onClick={() => change(pair, i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="formula" lang="en">
            <strong>{subject}</strong> <span className="muted">{modifier}</span>{" "}
            <strong>{correct ? verb : "___"}</strong> {end}
          </div>
          <div className="actions" role="group" aria-label="Chọn động từ">
            {forms.map(([, , option]) => (
              <button
                key={option}
                type="button"
                className="btn"
                aria-pressed={answer === option}
                onClick={() => {
                  stop();
                  setAnswer(option);
                }}
              >
                {option}
              </button>
            ))}
          </div>
          <div role="status">
            {answer === null ? (
              <p className="muted">
                Thử đọc câu khi tạm bỏ cụm <i lang="en">{modifier}</i>.
              </p>
            ) : correct ? (
              <>
                <p className="correct">
                  Đúng rồi! <b>{subject}</b> là số {plural ? "nhiều" : "ít"} nên
                  dùng <b>{verb}</b>.
                </p>
                <p>{vi}</p>
                <SentenceActions text={sentence} />
              </>
            ) : (
              <p className="incorrect">
                Thử lại nhé. Chủ ngữ chính là <b>{subject}</b>, số{" "}
                {plural ? "nhiều" : "ít"}. Cụm <i>{modifier}</i> chỉ bổ sung
                thông tin.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
