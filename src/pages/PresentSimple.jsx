import { useState } from "react";
import { Example, SentenceActions, useAudio } from "../components/Audio";
import {
  examples,
  endingRules,
  baseRules,
  mistakes,
  subjects,
  verbs,
  forms,
  buildSentence,
} from "../data/unit05";

export default function PresentSimple({ tab }) {
  return (
    <>
      <section id="overview" className="view" hidden={tab !== "overview"}>
        <h2>Quy tắc cốt lõi</h2>
        <p className="lead">
          Ở bài 4, bạn đã gặp <i lang="en">She does not know him.</i>{" "}
          <SentenceActions text="She does not know him." /> Trong câu này,{" "}
          <b>does</b> đã chia theo <i>she</i> nên <b>know</b> giữ nguyên. Đổi
          sang khẳng định, chính <b>know</b> nhận đuôi <b>-s</b>.
        </p>
        <div className="grid tri">
          <article className="panel">
            <div className="big">Thêm -s</div>
            <p>
              Với <b>he, she, it</b> hoặc tên một người, đa số động từ chỉ thêm{" "}
              <b>-s</b>.
            </p>
            <div className="key" lang="en">
              know → know<strong>s</strong>
            </div>
            <VerbExample pair={examples.knows} />
          </article>
          <article className="panel">
            <div className="big">Thêm -es</div>
            <p>
              Vẫn là <b>she</b>, nhưng <i>fix</i> kết thúc bằng <b>-x</b> nên
              thêm <b>-es</b>.
            </p>
            <div className="key" lang="en">
              fix → fix<strong>es</strong>
            </div>
            <VerbExample pair={examples.fixes} />
          </article>
          <article className="panel">
            <div className="big">Giữ nguyên</div>
            <p>
              Với <b>I, you, we, they</b> hoặc chủ ngữ số nhiều, dùng dạng gốc.
            </p>
            <div className="key" lang="en">
              fix → fix
            </div>
            <VerbExample pair={examples.fix} />
          </article>
        </div>
        <div className="panel spaced">
          <h3>Sơ đồ chọn dạng động từ</h3>
          <div className="diagram">
            <div className="node">
              <b>
                Động từ cần chia có đi sau trợ động từ do/does (kể cả phủ định)
                hoặc can, should, must… không?
              </b>
            </div>
            <div className="branch">
              <div>
                <div className="arrow">↓ Có</div>
                <div className="node">
                  <div className="result">Giữ nguyên</div>doesn’t fix · can fix
                </div>
              </div>
              <div>
                <div className="arrow">↓ Không</div>
                <div className="node">
                  <b>Chủ ngữ là ngôi thứ ba số ít?</b>
                  <br />
                  he, she, it, Mai, the app…
                </div>
                <div className="branch">
                  <div>
                    <div className="arrow">↓ Có</div>
                    <div className="node">
                      <div className="result">Chia động từ</div>works · fixes ·
                      studies
                    </div>
                  </div>
                  <div>
                    <div className="arrow">↓ Không</div>
                    <div className="node">
                      <div className="result">Giữ nguyên</div>work · fix · study
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="tip">
            Áp dụng cho động từ thường ở hiện tại đơn. Động từ <i>be</i> có ba
            dạng riêng là <i>am, is, are</i>.
          </p>
        </div>
        <div className="grid spaced">
          <SentenceBuilder />
          <div className="panel">
            <h3>Từ bài 4 đến bài 5</h3>
            <p>
              Giữ cùng chủ ngữ <i>she</i> và động từ <i>know</i>. Hãy tìm từ
              mang dấu hiệu ngôi thứ ba số ít trong mỗi câu.
            </p>
            <VerbExample pair={examples.negative} />
            <VerbExample pair={examples.knows} />
            <VerbExample pair={examples.question} />
            <p className="tip">
              Chỉ chia một lần. Nếu đã có <b>does</b>, dùng <b>know</b>. Tránh
              viết <s>does not knows</s> hoặc <s>Does she knows…?</s>
            </p>
          </div>
        </div>
      </section>
      <section id="endings" className="view" hidden={tab !== "endings"}>
        <h2>Khi nào thêm -s hoặc -es?</h2>
        <p className="lead">
          Khi động từ thường tự chia ở hiện tại đơn và chủ ngữ là ngôi thứ ba số
          ít, hãy nhìn đuôi của từ gốc để chọn cách viết.
        </p>
        <Rules items={endingRules} />
        <div className="panel spaced">
          <h3>Tìm đúng chủ ngữ</h3>
          <p>
            Đừng chỉ nhìn danh từ gần động từ nhất. Hãy tìm người, vật hoặc hoạt
            động được nói đến.
          </p>
          <VerbExample pair={examples.list} />
          <p>
            <b>List</b> là một danh sách. <i>Of bugs</i> chỉ giải thích danh
            sách đó gồm những gì.
          </p>
          <VerbExample pair={examples.testing} />
          <p>
            Ở bài 3, cả cụm <i>Testing early</i> chỉ một hoạt động nên{" "}
            <b>save</b> thêm <b>-s</b>.
          </p>
          <VerbExample pair={examples.never} />
          <p>
            <b>Never</b> là trạng từ. Dù câu có nghĩa phủ định, động từ vẫn chia
            theo <i>she</i>.
          </p>
        </div>
      </section>
      <section id="base" className="view" hidden={tab !== "base"}>
        <h2>Khi nào giữ nguyên động từ?</h2>
        <p className="lead">
          Dạng gốc là dạng bạn thấy trong từ điển, như <b>work</b>, <b>fix</b>{" "}
          và <b>study</b>. Hãy so sánh các cặp câu dưới đây.
        </p>
        <Rules items={baseRules} />
        <div className="panel spaced">
          <h3>Những lỗi thường gặp</h3>
          <div className="tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Cách viết sai</th>
                  <th>Cách sửa</th>
                  <th>Vì sao?</th>
                </tr>
              </thead>
              <tbody>
                {mistakes.map(([wrong, right, note]) => (
                  <tr key={wrong}>
                    <td className="incorrect" lang="en">
                      <s>{wrong}</s>
                    </td>
                    <td className="correct" lang="en">
                      {right}
                    </td>
                    <td>{note}</td>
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

function VerbExample({ pair: [marked, vi] }) {
  // Brackets mark the parts to emphasize visually, including individual suffixes.
  const parts = marked.split(/\[([^\]]+)\]/);
  return (
    <Example pair={[parts.join(""), vi]}>
      {parts.map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </Example>
  );
}

function Rules({ items }) {
  return (
    <div className="grid">
      {items.map(([title, note, pairs]) => (
        <article className="rule" key={title}>
          <h3>{title}</h3>
          <p>{note}</p>
          {pairs.map((pair) => (
            <VerbExample key={pair[0]} pair={pair} />
          ))}
        </article>
      ))}
    </div>
  );
}

function SentenceBuilder() {
  const { stop } = useAudio();
  const [subject, setSubject] = useState(0);
  const [verb, setVerb] = useState(2);
  const [form, setForm] = useState("affirmative");
  const [en, vi, reason] = buildSentence(subjects[subject], verbs[verb], form);
  return (
    <div className="panel decision" onChange={stop}>
      <h3>Thử đổi câu</h3>
      <p>
        Đổi <i>She</i> thành <i>They</i>, rồi thử câu phủ định và câu hỏi. Động
        từ nào thay đổi?
      </p>
      <label>
        Chủ ngữ
        <select
          id="subject"
          value={subject}
          onChange={(e) => setSubject(Number(e.target.value))}
        >
          {subjects.map(([name], i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Động từ
        <select
          id="verb"
          value={verb}
          onChange={(e) => setVerb(Number(e.target.value))}
        >
          {verbs.map(([name], i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Kiểu câu
        <select
          id="form"
          value={form}
          onChange={(e) => setForm(e.target.value)}
        >
          {Object.entries(forms).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <div className="decision-output" id="decisionOutput" role="status">
        <VerbExample pair={[en, vi]} />
        <p>{reason}</p>
      </div>
    </div>
  );
}
