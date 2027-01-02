import { useState } from "react";
import { Example, SentenceActions, useAudio } from "../components/Audio";
import { responseTimes } from "../data/unit05Comparisons";

export default function ComparisonIntro() {
  const [choice, setChoice] = useState(1);
  const { stop } = useAudio();
  const [minutes, en, vi, reason] = responseTimes[choice];
  return (
    <div className="comparison-intro">
      <a href="index.html">← Danh sách bài học</a>
      <div className="grid">
        <section className="panel">
          <div className="label">Giáo trình · Trang 46–54</div>
          <h2>Ai trả lời nhanh hơn?</h2>
          <p>
            Ở bài Hiện tại đơn, bạn đã chia <b>reply</b> thành <b>replies</b>{" "}
            theo chủ ngữ Mai. Từ <b>quickly</b> cho biết Mai trả lời như thế
            nào.
          </p>
          <Example
            pair={[
              "Mai replies to emails quickly.",
              "Mai trả lời email nhanh chóng.",
            ]}
          />
          <details>
            <summary>Nhớ lại cấu trúc ở Unit 04</summary>
            <Example
              pair={[
                "Please respond to this e-mail as soon as possible.",
                "Vui lòng phản hồi email này sớm nhất có thể.",
              ]}
            />
            <p>
              <b>As soon as possible</b> nghĩa là sớm nhất có thể. Để so tốc độ
              của hai người, đặt <b>quickly</b> giữa hai từ <b>as</b> rồi thêm
              người thứ hai.
            </p>
          </details>
        </section>
        <section className="panel try-comparison">
          <div className="label">Biến thể bổ sung · Thử đổi số phút</div>
          <h3>Thời gian trả lời một email</h3>
          <div
            className="actions"
            role="group"
            aria-label="Thời gian trả lời của Mai"
          >
            {responseTimes.map(([time], i) => (
              <button
                className="btn"
                key={time}
                aria-pressed={choice === i}
                onClick={() => {
                  stop();
                  setChoice(i);
                }}
              >
                {time} phút
              </button>
            ))}
          </div>
          <div className="time-chart">
            {[
              ["Mai", minutes],
              ["Linh", 10],
              ["Nam", 20],
            ].map(([name, value]) => (
              <div key={name}>
                <b>{name}</b>
                <span>
                  <i style={{ width: value * 5 + "%" }} />
                </span>
                {value} phút
              </div>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <strong lang="en">{en}</strong>
            <p>
              {vi} {reason}
            </p>
          </div>
          <SentenceActions text={en} />
        </section>
      </div>
    </div>
  );
}
