/**
 * AiHarnessHero.tsx
 * Intro section for the /free-stuff/ai-harness page: the shared ResourceHero
 * with the harness copy — headline, the "Includes" list of what's in the
 * repository, a note on how the harness evolved, and how it's delivered (GitHub).
 * Props: none — content sourced from aiHarnessContent.ts.
 */

import React from "react";
import ResourceHero from "./ResourceHero";
import { aiHarnessHero } from "../../lib/aiHarnessContent";

const AiHarnessHero: React.FC = () => (
  <ResourceHero
    content={{
      ...aiHarnessHero,
      notes: [aiHarnessHero.evolutionNote, aiHarnessHero.deliveryNote],
    }}
  />
);

export default AiHarnessHero;
