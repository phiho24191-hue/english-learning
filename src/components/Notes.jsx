import { useState } from "react";
import { SentenceActions, Sound } from "./Audio";
const icon = (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 5q7 7 0 14" />
  </svg>
);
const plain = (text) => text.replace(/[\[\]]/g, "");
export const searchKey = (text) =>
  plain(
    text
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replaceAll("đ", "d"),
  );
function NoteRow({ row: [term, meaning, ...examples] }) {
  const speech = term
    .replace(/ *\([^)]*\)/g, "")
    .replaceAll(" / ", ". ")
    .replaceAll(" + ", " plus ");
  return (
    <div>
      <dt lang="en">
        {term}
        <Sound text={speech}>{icon}</Sound>
      </dt>
      <dd>{meaning}</dd>
      {examples.map(([marked, vi]) => (
        <dd key={marked} className="note-example">
          <span lang="en">
            {marked
              .split(/[\[\]]/)
              .map((text, i) =>
                i % 2 ? <strong key={i}>{text}</strong> : text,
              )}
          </span>
          <span className="translation">{vi}</span>
          <SentenceActions text={plain(marked)} />
        </dd>
      ))}
    </div>
  );
}
export function Notes({ notes }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const total = notes.reduce((n, [, rows]) => n + rows.length, 0);
  const filtered = notes
    .map(([title, rows], i) => [
      title,
      rows.filter(
        (row) =>
          (!group || Number(group) === i) &&
          searchKey(row.flat().join(" ")).includes(searchKey(query)),
      ),
    ])
    .filter(([, rows]) => rows.length);
  const count = filtered.reduce((n, [, rows]) => n + rows.length, 0);
  return (
    <details className="notes">
      <summary>
        Ghi chú viết tay và từ mở rộng <small>{total} mục</small>
      </summary>
      <div className="note-tools">
        <input
          id="noteSearch"
          type="search"
          aria-label="Tìm trong ghi chú"
          placeholder="Tìm ghi chú Anh / Việt…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          id="noteGroup"
          aria-label="Chủ đề ghi chú"
          value={group}
          onChange={(e) => setGroup(e.target.value)}
        >
          <option value="">Tất cả chủ đề</option>
          {notes.map(([title], i) => (
            <option key={title} value={i}>
              {title}
            </option>
          ))}
        </select>
        <span id="noteStatus" role="status">
          {count} / {total} mục
        </span>
      </div>
      <p className="note-caption">
        Ví dụ bổ sung · Nhấn loa bên cạnh từ hoặc câu để nghe riêng từng phần.
      </p>
      <div id="noteList">
        {filtered.map(([title, rows]) => (
          <section key={title}>
            <h3>
              {title}
              <small>{rows.length} mục</small>
            </h3>
            <dl>
              {rows.map((row) => (
                <NoteRow key={row[0]} row={row} />
              ))}
            </dl>
          </section>
        ))}
        {count === 0 && (
          <p>
            Không tìm thấy ghi chú. Hãy thử từ khác hoặc chọn tất cả chủ đề.
          </p>
        )}
      </div>
    </details>
  );
}
