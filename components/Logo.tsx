const HALF =
  "M455 180C600 110 700 92 800 92C1040 92 1240 290 1240 540C1240 610 1220 670 1185 722L1070 600C1130 540 1160 470 1155 390C1150 345 1060 270 880 270C740 270 600 325 498 378L480 348L526 322L514 294L398 336L388 318L438 288L440 268L512 236L500 206L424 240L414 224L462 198Z";
const LINES =
  "M285 292L348 247M185 372L255 320M85 485L152 403M70 595L122 522M340 308L402 270M262 370L308 335M158 475L222 408M325 372L370 345M240 452L296 402M155 552L212 486M145 675L225 540M402 370L442 346M322 435L382 388M250 512L294 466M250 592L292 538M372 455L450 396M315 510L352 474";
const LETTERS =
  "M40 258L122 56H150L232 258H195L178 215H94L77 258ZM107 186H166L136 106ZM284 56H319V227H413V258H284ZM937 56H974L1017 196L1058 56H1086L1130 196L1170 56H1207L1144 258H1116L1072 118L1029 258H1001ZM1260 56H1295V258H1260ZM1362 258V56H1389L1494 195V56H1528V258H1502L1396 118V258Z";
const ROUNDS =
  "M612 98A87 87 0 1 0 631 165H549M884 157A86 86 0 1 1 712 157A86 86 0 1 1 884 157Z"; // the letters g and o

function Half({ color, turned }: { color: string; turned?: boolean }) {
  return (
    <g
      fill={color}
      stroke={color}
      strokeWidth="0"
      strokeLinejoin="miter"
      transform={turned ? "rotate(180 977.5 530.5)" : undefined}
    >
      <path d={HALF} />
      <path d={LINES} fill="none" strokeWidth="31" />
    </g>
  );
}

// wordId: lets the footer reuse the word (see Footer)
export default function Logo({ wordId }: { wordId?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 2270 336"
      role="img"
      aria-label="Algowin"
    >
      <g transform="translate(-18 -30) scale(.377)">
        <Half color="#fdb515" />
        <Half color="var(--logo)" turned />
      </g>
      <g
        id={wordId}
        transform="translate(730 11)"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0"
      >
        <path fillRule="evenodd" d={LETTERS} />
        <path d={ROUNDS} fill="none" strokeWidth="34" />
      </g>
    </svg>
  );
}
