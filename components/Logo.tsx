import type { CSSProperties } from "react";

// the word, letter by letter: a l g o w are lines, i and n are filled; gold: the bar of the a, the middle of the w
const LETTERS: { line?: string; fill?: string; gold?: string }[] = [
  {
    line: "M20 200V90A70 70 0 0 1 160 90V200",
    gold: "M40 112H140V152H40Z",
  },
  { line: "M224 0V180H334" },
  { line: "M514.6 43.4A80 80 0 1 0 538 100H466" },
  { line: "M762 100A80 80 0 1 1 602 100A80 80 0 1 1 762 100Z" },
  {
    line: "M826 0V90A90 90 0 0 0 1006 90V0",
    gold: "M896 0H936V170H896Z",
  },
  { fill: "M1084 76H1124V200H1084Z" },
  { fill: "M1182 0H1232L1312 133.3V0H1352V200H1302L1222 66.7V200H1182Z" },
];
// the signal of the i
const SIGNAL =
  "M1134.8 3.8A46 46 0 0 1 1134.8 72.2M1073.2 3.8A46 46 0 0 0 1073.2 72.2";
const gold = "var(--logo-gold, #fdb515)";

// --i: the order in which the parts are drawn in the menu (Logo.css)
const order = (i: number) => ({ "--i": i }) as CSSProperties;

// nine squares with a winning line of three, then the word. wordId: lets the footer reuse the word (see Footer)
export default function Logo({ wordId }: { wordId?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      // the letters are 200 tall; the space above and below keeps them at two thirds of the logo's height
      viewBox="0 -50 1692 300"
      role="img"
      aria-label="Algowin"
    >
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((column) => (
          <rect
            key={`${row}${column}`}
            style={order(row + column)}
            pathLength="1"
            x={column * 92}
            y={row * 92 - 25}
            width="66"
            height="66"
            rx="14"
            fill={row + column === 2 ? gold : "currentColor"}
          />
        )),
      )}
      <g transform="translate(340 0)">
        <g id={wordId}>
          {LETTERS.map((letter, i) => (
            <g key={i} className="lg-letter" style={order(i)}>
              {letter.gold && (
                <path className="lg-gold" d={letter.gold} fill={gold} />
              )}
              {letter.line && (
                <path
                  className="lg-line"
                  pathLength="1"
                  d={letter.line}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="40"
                />
              )}
              {letter.fill && (
                <path className="lg-fill" d={letter.fill} fill="currentColor" />
              )}
            </g>
          ))}
          <circle className="lg-dot" cx="1104" cy="38" r="20" fill={gold} />
          <path
            className="lg-signal"
            d={SIGNAL}
            fill="none"
            stroke={gold}
            strokeWidth="17"
          />
        </g>
      </g>
    </svg>
  );
}
