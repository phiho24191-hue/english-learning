import { SentenceActions, Example } from "../components/Audio";
export function Tenses({ words, passives, contrasts }) {
  return (
    <>
      <div className="panel gblock" style={{ marginTop: 14 }}>
        <h3>Passive Voice — Câu bị động</h3>
        <div className="formula">BE (chia theo thì) + V3</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Thì</th>
                <th>Cấu trúc</th>
                <th>Ví dụ</th>
              </tr>
            </thead>
            <tbody>
              {passives.map(([tense, pattern, en]) => (
                <tr key={tense}>
                  <td>{tense}</td>
                  <td>{pattern}</td>
                  <td>
                    {en} <SentenceActions text={en} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="split">
        <article className="panel">
          <h3>Was modified vs. Has been modified</h3>
          <p>
            <b>Was modified:</b> nhấn mạnh sự kiện đã xảy ra trong quá khứ.
          </p>
          <Example
            pair={["The bug was fixed yesterday.", "Lỗi đã được sửa hôm qua."]}
          />
          <p>
            <b>Has been modified:</b> nhấn mạnh kết quả liên quan đến hiện tại.
          </p>
          <Example
            pair={[
              "The bug has been fixed. Please try again.",
              "Lỗi đã được sửa. Vui lòng thử lại.",
            ]}
          />
          <p className="muted small">
            Quá khứ đơn vẫn có thể ảnh hưởng đến hiện tại; khác biệt là trọng
            tâm của người nói.
          </p>
        </article>
        <article className="panel">
          <h3>Please be advised that…</h3>
          <div className="formula">Please + be + V3</div>
          <p>
            Câu cầu khiến bị động dùng <b>be</b> nguyên mẫu. Trong mệnh đề sau{" "}
            <b>that</b>, động từ vẫn chia theo thì.
          </p>
          <Example pair={words[4][6][0]} />
          <h3 style={{ marginTop: 18 }}>Next week</h3>
          <p>
            Thông thường không dùng on/in/at trước{" "}
            <b>next week, last month, this year</b>.
          </p>
          <Example pair={words[15][7]} />
        </article>
      </div>
      <h2 style={{ marginTop: 22 }}>Phân biệt từ vựng</h2>
      <div className="grid">
        {contrasts.map(([heading, text, pair]) => (
          <article className="panel" key={heading}>
            <h3>{heading}</h3>
            <p>{text}</p>
            <Example pair={pair} />
          </article>
        ))}
      </div>
    </>
  );
}
