import { Fragment } from "react";

const subscriptDigits = "₀₁₂₃₄₅₆₇₈₉";

/** Unicode indekse iz sadržaja (CaF₂) prikazuje kao <sub>, neovisno o fontu uređaja. */
export function ChemText({ children }: { children: string }) {
  return children.split(/([₀-₉]+)/).map((part, index) =>
    index % 2 ? (
      <sub key={index}>{Array.from(part, (digit) => subscriptDigits.indexOf(digit)).join("")}</sub>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
