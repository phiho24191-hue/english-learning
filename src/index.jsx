import { mount, useStored } from "./mount";
import { lessons } from "./data/catalog";
import Brand from "./pages/Brand";
import "./styles/home.css";
const options = {
  original: "Thứ tự giáo trình",
  todo: "Chưa học xong trước",
  done: "Đã học xong trước",
  title: "Tên bài A–Z",
  custom: "Tự sắp xếp",
};
const ids = lessons.map((l) => l.id);
function normalize(saved) {
  const valid = (items) =>
    Array.isArray(items) ? items.filter((id) => ids.includes(id)) : [];
  return {
    done: [...new Set(valid(saved?.done))],
    sort: Object.hasOwn(options, saved?.sort) ? saved.sort : "original",
    order: [...new Set([...valid(saved?.order), ...ids])],
  };
}
function Home() {
  const [state, save, failed] = useStored(
    "business-english:lessons:v1",
    normalize,
  );
  const { done, order, sort } = state;
  const sorted = [...lessons];
  if (sort === "custom")
    sorted.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  if (sort === "title")
    sorted.sort((a, b) => a.title.localeCompare(b.title, "vi"));
  if (sort === "todo" || sort === "done")
    sorted.sort(
      (a, b) =>
        (sort === "todo" ? 1 : -1) *
        (done.includes(a.id) - done.includes(b.id)),
    );
  function move(i, step, button) {
    const next = [...order];
    const j = i + step;
    [next[i], next[j]] = [next[j], next[i]];
    save({ ...state, order: next });
    requestAnimationFrame(() => {
      const target = button.disabled
        ? button.parentElement.querySelector("button:enabled")
        : button;
      target.focus({ preventScroll: true });
      target.closest(".card").scrollIntoView({ block: "nearest" });
    });
  }
  return (
    <>
      <Brand />
      <main>
        <h1 id="lessons">Danh sách bài học</h1>
        <div className="controls">
          <div className="progress">
            <span id="summary" role="status">
              Đã học xong {done.length} / {ids.length} bài
            </span>
            <progress
              id="progress"
              aria-labelledby="summary"
              value={done.length}
              max={ids.length}
            />
          </div>
          <label className="sort">
            Sắp xếp
            <select
              id="sort"
              value={sort}
              onChange={(e) => save({ ...state, sort: e.target.value })}
            >
              {Object.entries(options).map(([key, label]) => (
                <option value={key} key={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        {failed && (
          <p id="notice" role="status">
            Trình duyệt không cho phép lưu. Các thay đổi chỉ có hiệu lực trên
            trang đang mở.
          </p>
        )}
        <nav aria-labelledby="lessons">
          {sorted.map(({ id, title, cover, topic, description }, i) => {
            const complete = done.includes(id);
            return (
              <div className={complete ? "card done" : "card"} key={id}>
                <div className="surface">
                  <a
                    className="lesson"
                    href={id}
                    aria-label={topic + " · " + title}
                  >
                    {cover}
                    <div className="content">
                      <span className="topic" lang="en">
                        {topic}
                      </span>
                      <h2>{title}</h2>
                      <p>{description}</p>
                      <span className="open">
                        Mở bài học <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </a>
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={complete}
                      aria-label={"Đã học xong " + title}
                      onChange={() =>
                        save({
                          ...state,
                          done: complete
                            ? done.filter((x) => x !== id)
                            : [...done, id],
                        })
                      }
                    />
                    Đã học xong
                  </label>
                </div>
                {sort === "custom" && (
                  <div className="move">
                    <button
                      data-step="-1"
                      disabled={!i}
                      aria-label={"Chuyển " + title + " lên"}
                      onClick={(e) => move(i, -1, e.currentTarget)}
                    >
                      ↑ Lên
                    </button>
                    <span>
                      {i + 1} / {ids.length}
                    </span>
                    <button
                      data-step="1"
                      disabled={i === ids.length - 1}
                      aria-label={"Chuyển " + title + " xuống"}
                      onClick={(e) => move(i, 1, e.currentTarget)}
                    >
                      ↓ Xuống
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </main>
    </>
  );
}
mount(<Home />);
