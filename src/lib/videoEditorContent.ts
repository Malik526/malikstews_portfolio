/**
 * videoEditorContent.ts
 * Single source of truth for all text content on the /free-stuff/claude-video-editor page.
 */

export const videoEditorMeta = {
  title: "Turn Claude Code Into Your Video Editor | Malik Stewart",
  description:
    "The setup I use to have Claude Code cut, caption and export my talking-head videos. No VS Code, no coding: one app, a folder of clips, and three copy-paste prompts. Free PDF guide.",
};

export const videoEditorHero = {
  label: "FREE GUIDE",
  headline: "Turn Claude Code into your video editor",
  subtext:
    "The setup I use to have Claude Code cut, caption and export my talking-head videos. No VS Code and no coding: one app, a folder of clips, and three prompts you copy and paste.",
  includes: [
    "Installing Claude Code in the desktop app, no terminal needed",
    "One prompt that installs ffmpeg, Python and Whisper for you",
    "The first-edit prompt: cut dead air, bold captions, vertical export",
    "How to give notes and turn it into a one-sentence workflow",
  ],
  notes: [
    "A 5-page PDF for Mac or Windows. You'll need a paid Claude plan (Pro or Max), and setup takes about 20 minutes.",
  ],
};

export const videoEditorForm = {
  nameLabel: "Name",
  emailLabel: "Email",
  submitLabel: "Send me the guide",
  submittingLabel: "Sending...",
  successHeadlineNew: "You're in.",
  successHeadlineExisting: "Welcome back.",
  successBody: "Your guide is ready. Open it on your computer and follow the steps in order.",
  ctaLabel: "Open the PDF guide",
  ctaIcon: "description",
  genericError: "Something went wrong. Please try again.",
  invalidNameError: "Enter your name.",
  invalidEmailError: "Enter a valid email address.",
};
