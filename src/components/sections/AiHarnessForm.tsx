/**
 * AiHarnessForm.tsx
 * Name + email capture for the AI Harness resource: the shared ResourceForm
 * with the harness copy. After a confirmed claim it shows the GitHub
 * repository CTA (resource.accessUrl) — no file is downloaded; the repository
 * is the canonical distribution.
 * Props: none — content sourced from aiHarnessContent.ts.
 */

import React from "react";
import ResourceForm from "./ResourceForm";
import { aiHarnessForm } from "../../lib/aiHarnessContent";

const AiHarnessForm: React.FC = () => (
  <ResourceForm
    resourceId="ai-harness"
    content={{
      ...aiHarnessForm,
      successNote: aiHarnessForm.autobuildNote,
      ctaLabel: aiHarnessForm.githubCtaLabel,
    }}
  />
);

export default AiHarnessForm;
