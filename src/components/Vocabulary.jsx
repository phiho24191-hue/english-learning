import { useState } from "react";
import { AudioControls, Example, Sound, SentenceActions } from "./Audio";
import { Notes, searchKey } from "./Notes";

function tileStyle(i, data) {
  if (data.id !== "02") {
    const rows = data.words.length / 5;
    return {
      "--tile-x": (i % 5) * 25 + "%",
      "--tile-y": (Math.floor(i / 5) * 100) / (rows - 1) + "%",
      "--tile-size": "500% " + rows * 100 + "%",
      "--tile-ratio": "10/7",
    };
  }
  // Unit 02 uses a hand-cropped PNG with irregular gutters.
  const xs = [0, 283, 560, 839, 1122],
    ys = [0, 280, 561, 840, 1121, 1402],
    col = i % 4,
    row = Math.floor(i / 4);
  const left = xs[col] + 2,
    top = ys[row] + 2,
    w = xs[col + 1] - left - 2,
    h = ys[row + 1] - top - 2;
  return {
    "--tile-x": (100 * left) / (1122 - w) + "%",
    "--tile-y": (100 * top) / (1402 - h) + "%",
    "--tile-size": 112200 / w + "% " + 140200 / h + "%",
    "--tile-ratio": w + "/" + h,
  };
}
function Picture({ i, data, compact }) {
  const caption = data.artCaptions[i];
  const tile = (
    <span
      className="tile"
      role="img"
      aria-label={caption}
      style={tileStyle(i, data)}
    />
  );
  return compact ? (
    <span className="word-visual">{tile}</span>
  ) : (
    <figure className="word-visual">
      {tile}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
function Progress({ learned, data }) {
  return (
    <div className="progress" aria-label="Tiến độ">
      <div
        style={{ width: (learned.length * 100) / data.words.length + "%" }}
      />
    </div>
  );
}
function Mark({ i, learned, toggle, flash = false }) {
  const known = learned.includes(i);
  return (
    <button
      className={"btn " + (known ? "known" : flash ? "primary" : "")}
      data-mark={i}
      id={flash ? "markFlash" : undefined}
      onClick={() => toggle(i)}
      aria-pressed={known}
    >
      {known ? "✓ Đã thuộc" : "Đánh dấu đã thuộc"}
    </button>
  );
}
export function Vocabulary({ data, learned, toggle }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const visible = data.words
    .map((word, i) => i)
    .filter(
      (i) =>
        (filter === "all" || learned.includes(i) === (filter === "learned")) &&
        searchKey(data.words[i].flat(3).join(" ")).includes(searchKey(query)),
    );
  return (
    <>
      <h2>{data.words.length} từ vựng</h2>
      <div className="toolbar">
        <input
          id="search"
          type="search"
          aria-label="Tìm từ vựng"
          placeholder="Tìm từ, nghĩa hoặc cụm từ…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          id="filter"
          aria-label="Lọc từ vựng"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">Tất cả</option>
          <option value="unlearned">Chưa thuộc</option>
          <option value="learned">Đã thuộc</option>
        </select>
        <AudioControls />
      </div>
      <Progress data={data} learned={learned} />
      <p className="muted small">
        {visible.length} / {data.words.length} từ
      </p>
      <p className="notice">
        Nhấn nút loa để nghe ngay trong trang. Google TTS cần Internet. Nếu
        không phát được, trang thử dùng giọng tiếng Anh của thiết bị.
      </p>
      {data.notes.length > 0 && <Notes notes={data.notes} />}
      <div className="grid" id="wordGrid">
        {visible.map((i) => {
          const [term, ipa, pos, meaning, family, phrases, examples, work] =
            data.words[i];
          return (
            <article className="word" key={i}>
              <div className="word-head">
                <h3>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <span lang="en">{term}</span>
                </h3>
                <Sound text={term} />
              </div>
              <div className="ipa">
                {ipa} · {pos}
              </div>
              <div className="meaning">{meaning}</div>
              <Picture data={data} i={i} />
              <div>
                <div className="label">Word family &amp; từ gần nghĩa</div>
                <div className="tags">
                  {family.map((x) => (
                    <span key={x} className="tag">
                      {x}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="label">Collocations &amp; cấu trúc</div>
                {phrases.map((x) => (
                  <div className="small" key={x}>
                    {x}
                  </div>
                ))}
              </div>
              <div className="label">Ví dụ giáo trình · đã hiệu đính</div>
              {examples.map((pair) => (
                <Example key={pair[0]} pair={pair} />
              ))}
              <Example pair={work} work />
              <Mark i={i} learned={learned} toggle={toggle} />
            </article>
          );
        })}
        {!visible.length && <p className="empty">Không tìm thấy từ phù hợp.</p>}
      </div>
    </>
  );
}
export function Flashcards({ data, learned, toggle, reset }) {
  const [order, setOrder] = useState(() => data.words.map((_, i) => i));
  const [review, setReview] = useState(false);
  const [pos, setPos] = useState(0);
  const [flip, setFlip] = useState(false);
  const deck = review ? order.filter((i) => !learned.includes(i)) : order;
  const index = pos < deck.length ? pos : 0;
  const i = deck[index],
    word = data.words[i];
  function go(next = 0) {
    setFlip(false);
    setPos(next);
  }
  function shuffle() {
    const next = [...order];
    for (let j = next.length - 1; j > 0; j--) {
      const other = Math.floor(Math.random() * (j + 1));
      [next[j], next[other]] = [next[other], next[j]];
    }
    setOrder(next);
    go();
  }
  return (
    <>
      <h2>Flashcards</h2>
      <div className="panel flash">
        <div className="actions between">
          <span id="flashCount" className="muted">
            {word ? "Thẻ " + (index + 1) + "/" + deck.length : "Hoàn thành"}
          </span>
          <span>
            Đã thuộc {learned.length}/{order.length}
          </span>
        </div>
        <Progress learned={learned} data={data} />
        {word ? (
          <>
            <button
              id="flashFace"
              title="Lật thẻ"
              className="flashface"
              onClick={() => setFlip(!flip)}
            >
              {flip ? (
                <>
                  <strong>{word[3]}</strong>
                  <span>{word[5][0]}</span>
                  <Picture compact i={i} data={data} />
                  <span lang="en">{word[7][0]}</span>
                  <span className="small">{word[7][1]}</span>
                  <span className="small muted">Nhấn để xem từ tiếng Anh</span>
                </>
              ) : (
                <>
                  <strong lang="en">{word[0]}</strong>
                  <span>{word[1]}</span>
                  <span className="small muted">Nhấn để xem nghĩa</span>
                </>
              )}
            </button>
            <div className="actions between spaced">
              <button
                className="btn"
                id="prev"
                onClick={() => go((index + deck.length - 1) % deck.length)}
              >
                ← Trước
              </button>
              {flip ? (
                <SentenceActions id="flashAudio" text={word[7][0]}>
                  🔊 Nghe câu
                </SentenceActions>
              ) : (
                <Sound id="flashAudio" text={word[0]}>
                  🔊 Nghe từ
                </Sound>
              )}
              <Mark
                flash
                i={i}
                learned={learned}
                toggle={(id) => {
                  toggle(id);
                  if (review) go(index === deck.length - 1 ? 0 : index);
                }}
              />
              <button
                className="btn"
                id="next"
                onClick={() => go((index + 1) % deck.length)}
              >
                Tiếp →
              </button>
            </div>
          </>
        ) : (
          <p>Bạn đã thuộc tất cả các từ.</p>
        )}
        <div className="actions spaced">
          <button
            className="btn"
            id="review"
            onClick={() => {
              setReview(!review);
              go();
            }}
          >
            {review ? "Tất cả thẻ" : "Ôn từ chưa thuộc"}
          </button>
          <button
            className="btn"
            id="shuffle"
            disabled={!word}
            onClick={shuffle}
          >
            Xáo trộn
          </button>
          <button
            className="btn"
            id="reset"
            onClick={() => {
              if (window.confirm("Xóa toàn bộ tiến độ đã thuộc?")) {
                reset();
                setReview(false);
                go();
              }
            }}
          >
            Đặt lại tiến độ
          </button>
        </div>
      </div>
    </>
  );
}
