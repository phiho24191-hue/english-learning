import { examples, theRules, zeroRules, cmp, mistakes } from "../data/articles";
import { SentenceActions, Example } from "../components/Audio";
import { useState } from "react";
export default function ArticleRules({ tab }) {
  return (
    <>
      <section id="overview" hidden={tab !== "overview"}>
        <h2>Quy tắc cốt lõi</h2>
        <p className="lead">
          Điều quan trọng nhất không phải là danh từ số ít hay số nhiều, mà là
          người nghe có xác định được đối tượng đang được nhắc đến hay không.
        </p>
        <div className="grid tri">
          <article className="panel">
            <div className="big">A / AN</div>
            <p>Danh từ đếm được số ít, chưa xác định cụ thể.</p>
            <div className="visual-nouns" aria-label="Một quả táo bất kỳ">
              <span className="object">🍎</span>
              <span className="object">🍎</span>
              <span className="object">🍎</span>
            </div>
            <Example pair={examples.apple1} />
          </article>
          <article className="panel">
            <div className="big">THE</div>
            <p>Đối tượng cụ thể, người nghe có thể xác định.</p>
            <div
              className="visual-nouns"
              aria-label="Một quả táo cụ thể được chọn"
            >
              <span className="object faded">🍎</span>
              <span className="object focus">🍎</span>
              <span className="object faded">🍎</span>
            </div>
            <Example pair={examples.apple2} />
          </article>
          <article className="panel">
            <div className="big">Ø</div>
            <p>Danh từ số nhiều hoặc không đếm được mang nghĩa chung.</p>
            <div className="visual-nouns" aria-label="Táo nói chung">
              <span className="object">🍏</span>
              <span className="object">🍎</span>
              <span className="object">🍏</span>
            </div>
            <Example pair={examples.apple3} />
          </article>
        </div>
        <div className="panel spaced">
          <h3>Sơ đồ quyết định</h3>
          <p className="small muted">
            Áp dụng cho danh từ thông thường chưa có từ hạn định như my, our,
            this, some.
          </p>
          <div className="diagram">
            <div className="node">
              <b>Người nghe có xác định được đối tượng cụ thể không?</b>
            </div>
            <div className="branch">
              <div>
                <div className="arrow">↓ Có</div>
                <div className="node">
                  <div className="result">THE</div>
                  <span>the server / the servers</span>
                </div>
              </div>
              <div>
                <div className="arrow">↓ Không</div>
                <div className="node">
                  <b>Danh từ đếm được số ít?</b>
                </div>
                <div className="branch">
                  <div>
                    <div className="arrow">↓ Có</div>
                    <div className="node">
                      <div className="result">A / AN</div>
                      <span>a server</span>
                    </div>
                  </div>
                  <div>
                    <div className="arrow">↓ Không</div>
                    <div className="node">
                      <div className="result">Ø</div>
                      <span>servers / software</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid spaced">
          <Decision />
          <div className="panel">
            <h3>A hay AN?</h3>
            <p>
              Dựa vào <b>âm đầu</b> của từ đứng ngay sau mạo từ, không phải chữ
              cái đầu.
            </p>
            <Example pair={examples.auser} />
            <Example pair={examples.anhour} />
            <Example pair={examples.anapi} />
            <Example pair={examples.auniversity} />
            <div className="tip">
              Không dùng a/an với danh từ số nhiều hoặc danh từ không đếm được
              trong nghĩa thông thường.
            </div>
          </div>
        </div>
        <div className="panel spaced">
          <h3>Ví dụ từ bài học của bạn</h3>
          <Example pair={examples.team} />
          <div className="key">
            The + Vietnam (bổ nghĩa) + team (danh từ chính)
          </div>
          <p>
            Vietnam là tên riêng, nhưng danh từ chính của cả cụm vẫn là{" "}
            <b>team</b>. Đây là một đội ngũ cụ thể nên dùng the.
          </p>
          <Example pair={examples.ourteam} />
          <p className="muted small">
            Our đã là từ hạn định, nên không thêm the trước our.
          </p>
        </div>
      </section>
      <section id="the" hidden={tab !== "the"}>
        <h2>Khi nào dùng THE?</h2>
        <p className="lead">
          Dùng the khi đối tượng có thể được xác định trong ngữ cảnh, bất kể là
          số ít, số nhiều hay không đếm được.
        </p>
        <Rules items={theRules} />
        <div className="panel spaced">
          <h3>So sánh trong công việc IT</h3>
          <div className="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Chưa xác định hoặc nói chung</th>
                  <th>Đã xác định</th>
                </tr>
              </thead>
              <tbody>
                {cmp.map(([a, b]) => (
                  <tr key={a}>
                    <td>
                      {a} <SentenceActions text={a} />
                    </td>
                    <td>
                      {b} <SentenceActions text={b} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section id="zero" hidden={tab !== "zero"}>
        <h2>Khi nào không dùng THE?</h2>
        <p className="lead">
          Không có the không có nghĩa là luôn bỏ mọi mạo từ. Danh từ đếm được số
          ít thường cần a/an hoặc một từ hạn định khác.
        </p>
        <Rules items={zeroRules} />
        <div className="panel spaced">
          <h3>Tên riêng và ngoại lệ</h3>
          <p>
            Thông thường không dùng mạo từ với tên người, thành phố, quốc gia,
            công ty hoặc ngày trong tuần: Vietnam, Hong Kong, John, Microsoft,
            Monday.
          </p>
          <p>
            <b>Một số tên địa lý có the:</b> the United States, the United
            Kingdom, the Netherlands, the Pacific Ocean.
          </p>
          <p className="tip">
            Vẫn có ngoại lệ theo tên gọi chính thức hoặc ngữ cảnh. Ví dụ, tên
            đội có thể có cách dùng khác nhau.
          </p>
        </div>
        <div className="panel spaced">
          <h3>Những lỗi thường gặp</h3>
          <div className="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Sai trong ngữ cảnh này</th>
                  <th>Đúng</th>
                  <th>Lý do</th>
                </tr>
              </thead>
              <tbody>
                {mistakes.map(([bad, good, why]) => (
                  <tr key={bad}>
                    <td className="incorrect">{bad}</td>
                    <td className="correct">{good}</td>
                    <td>{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
function Rules({ items }) {
  return (
    <div className="grid">
      {items.map(([title, rule, examples]) => (
        <article className="rule" key={title}>
          <h3>{title}</h3>
          <p>{rule}</p>
          {examples.map((pair) => (
            <Example key={pair[0]} pair={pair} />
          ))}
        </article>
      ))}
    </div>
  );
}
function Decision() {
  const [values, setValues] = useState({
    noun: "single",
    determiner: "no",
    specific: "no",
    initial: "consonant",
  });
  const { noun, determiner: det, specific, initial: init } = values;
  let label, msg;
  if (det === "yes") {
    label = "Không thêm mạo từ";
    msg = "Đã có từ hạn định. Ví dụ: my team, this document.";
  } else if (noun === "proper") {
    label = "Ø";
    msg =
      "Tên riêng thông thường không dùng mạo từ: Vietnam, Hong Kong. Một số tên có the theo quy ước.";
  } else if (specific === "yes") {
    label = "THE";
    msg = "Đối tượng đã xác định: the server, the servers, the information.";
  } else if (noun === "single") {
    label = init === "vowel" ? "AN" : "A";
    msg =
      init === "vowel"
        ? "Dùng an trước âm nguyên âm: an API, an hour."
        : "Dùng a trước âm phụ âm: a server, a user.";
  } else {
    label = "Ø";
    msg =
      "Danh từ số nhiều hoặc không đếm được mang nghĩa chung: servers, software.";
  }
  return (
    <div className="panel decision">
      <h3>Thử chọn mạo từ</h3>
      <label>
        Loại danh từ
        <select
          id="noun"
          value={values.noun}
          onChange={(e) => setValues({ ...values, noun: e.target.value })}
        >
          <option value="single">Đếm được số ít</option>
          <option value="plural">Đếm được số nhiều</option>
          <option value="mass">Không đếm được</option>
          <option value="proper">Tên riêng thông thường</option>
        </select>
      </label>
      <label>
        Đã có từ hạn định?
        <select
          id="determiner"
          value={values.determiner}
          onChange={(e) => setValues({ ...values, determiner: e.target.value })}
        >
          <option value="no">Chưa có</option>
          <option value="yes">Có: my, our, this, some…</option>
        </select>
      </label>
      <label>
        Đối tượng đã được xác định?
        <select
          id="specific"
          value={values.specific}
          onChange={(e) => setValues({ ...values, specific: e.target.value })}
        >
          <option value="no">Chưa xác định</option>
          <option value="yes">Đã xác định</option>
        </select>
      </label>
      <label
        id="soundLabel"
        hidden={det === "yes" || noun !== "single" || specific === "yes"}
      >
        Âm đầu của từ đứng ngay sau mạo từ
        <select
          id="initial"
          value={values.initial}
          onChange={(e) => setValues({ ...values, initial: e.target.value })}
        >
          <option value="consonant">Âm phụ âm</option>
          <option value="vowel">Âm nguyên âm</option>
        </select>
      </label>
      <div className="decision-output" role="status">
        <strong>{label}</strong>
        <div>{msg}</div>
      </div>
    </div>
  );
}
