import type { Slide } from "@/types/slides";

import { slide as slide01 } from "./slides/01-title";
import { slide as slide02 } from "./slides/02-agenda";
import { slide as slide03 } from "./slides/03-what-is-ai-security";
import { slide as slide04 } from "./slides/04-threat-model";
import { slide as slide05 } from "./slides/05-adversarial-examples";
import { slide as slide06 } from "./slides/06-data-poisoning";
import { slide as slide07 } from "./slides/07-defense-mechanisms";
import { slide as slide08 } from "./slides/08-privacy-attacks";
import { slide as slide09 } from "./slides/09-case-study";
import { slide as slide10 } from "./slides/10-key-takeaways";

export const slides: Slide[] = [
  slide01,
  slide02,
  slide03,
  slide04,
  slide05,
  slide06,
  slide07,
  slide08,
  slide09,
  slide10,
];
