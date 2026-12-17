export default function RockBreak() {
  return (
    <div className="layer">
      <svg viewBox="0 0 320 200" role="img" aria-label="A person smashing a rock with a hammer">
        <g stroke="#fff" strokeWidth="9" strokeLinecap="round" fill="none">
          <circle cx="108" cy="60" r="15" fill="#fff" stroke="none" />
          <path d="M112 80L100 135L75 182M100 135L125 182" />
          <g className="arm">
            <path d="M115 92L158 100L185 82" />
            <path d="M178 65L198 95" stroke="#4169E1" strokeWidth="20" />
          </g>
        </g>
        <g fill="#8fa3e8">
          <path className="l" d="M175 182L185 135L220 112L228 140L215 155L230 182Z" />
          <path className="r" d="M230 182L215 155L228 140L220 112L265 130L285 182Z" />
        </g>
      </svg>
      <h2 className="words">Dare to be different</h2>
    </div>
  );
}
