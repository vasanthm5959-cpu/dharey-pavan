"use client";

import { useEffect, useState } from "react";
import { ROTATOR_WORDS } from "@/lib/site";

export default function Rotator() {
  const [text, setText] = useState<string>(ROTATOR_WORDS[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let len = ROTATOR_WORDS[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    // start by holding the first word, then delete and cycle
    const tick = () => {
      const current = ROTATOR_WORDS[word];
      if (deleting) {
        len -= 1;
        setText(current.slice(0, Math.max(len, 0)));
        if (len <= 0) {
          deleting = false;
          word = (word + 1) % ROTATOR_WORDS.length;
          timer = setTimeout(tick, 250);
          return;
        }
        timer = setTimeout(tick, 45);
      } else {
        const next = ROTATOR_WORDS[word];
        len += 1;
        setText(next.slice(0, len));
        if (len >= next.length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
          return;
        }
        timer = setTimeout(tick, 85);
      }
    };
    timer = setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <span className="sr-only">software</span>
      <span className="rotator" aria-hidden="true">
        <span className="rotator-text">{text}</span>
        <span className="caret" />
      </span>
    </>
  );
}
