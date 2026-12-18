import { TextMorph } from "torph/react";
import { words } from "torph/plugins/words";

const wholeWords = [words()];

// Swap unrelated words together and keep matching words in place.
export function MorphLabel({
  children,
  phrase = false,
  disabled = false,
}: {
  children: string;
  phrase?: boolean;
  disabled?: boolean;
}) {
  return (
    <TextMorph
      duration={phrase ? 250 : 200}
      ease="cubic-bezier(.2,0,0,1)"
      disabled={disabled}
      respectReducedMotion
      plugins={phrase ? wholeWords : undefined}
    >
      {children}
    </TextMorph>
  );
}
