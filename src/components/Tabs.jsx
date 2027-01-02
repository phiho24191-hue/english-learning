import { useAudio } from "./Audio";
export function Tabs({ items, tab, select }) {
  const { stop } = useAudio();
  return (
    <nav aria-label="Nội dung bài học">
      {Object.entries(items).map(([id, name]) => (
        <button
          key={id}
          data-tab={id}
          className={tab === id ? "active" : ""}
          aria-current={tab === id ? "page" : undefined}
          onClick={() => {
            stop();
            select(id);
            window.scrollTo(0, 0);
          }}
        >
          {name}
        </button>
      ))}
    </nav>
  );
}
