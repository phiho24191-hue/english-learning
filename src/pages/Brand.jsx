export default function Brand() {
  return (
    <header>
      <div className="bar">
        <div className="brand" lang="en">
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 8Q10 4 2 5v18q8-1 13 3 5-4 13-3V5q-8-1-13 3v18" />
          </svg>
          Business English
        </div>
        <div className="level">
          <svg
            width="18"
            height="16"
            viewBox="0 0 18 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect y="10" width="4" height="6" rx="1" />
            <rect x="7" y="5" width="4" height="11" rx="1" />
            <rect x="14" width="4" height="16" rx="1" opacity=".4" />
          </svg>
          B1–B2
        </div>
      </div>
    </header>
  );
}
