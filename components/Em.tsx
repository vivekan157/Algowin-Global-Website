// *words* between two stars show in yellow
export default function Em({ text }: { text: string }) {
  return text
    .split("*")
    .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}
