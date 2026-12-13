/**
 * VideoEditorGuidePage.tsx
 * Assembles the /free-stuff/claude-video-editor landing page route: the lead
 * capture for the "Turn Claude Code into your video editor" PDF guide.
 * Section order: LeadGenHeader -> ResourceHero -> ResourceForm -> MinimalFooter.
 * Its parent is the resource library, so the header's back link points to /free-stuff.
 */

import React from "react";
import { LeadGenHeader, MinimalFooter } from "../components/layout";
import { ResourceHero, ResourceForm } from "../components/sections";
import { freeStuffFooter, freeStuffParentNav } from "../lib/freeStuffContent";
import { videoEditorForm, videoEditorHero } from "../lib/videoEditorContent";

const VideoEditorGuidePage: React.FC = () => {
  return (
    <div className="text-on-surface selection:bg-secondary-fixed">
      <LeadGenHeader {...freeStuffParentNav} />

      <main className="pt-24">
        <ResourceHero content={videoEditorHero} />
        <ResourceForm resourceId="claude-video-editor" content={videoEditorForm} ctaNewTab />
      </main>

      <MinimalFooter {...freeStuffFooter} />
    </div>
  );
};

export default VideoEditorGuidePage;
