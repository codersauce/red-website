/** Chapters of the Margin Notes video. Files: public/_video/margin-notes/N.mp4 and public/media/tutorials/margin-notes/N.en.vtt. */
export const marginNotesChapters = [
  { title: "What we're building", length: "1:03" },
  { title: "The first command", length: "1:57" },
  { title: "Show the note", length: "2:16" },
  { title: "Make it stay", length: "1:18" },
  { title: "Follow the line", length: "4:53" },
  { title: "The disappearing note", length: "1:26" },
  { title: "All notes in one list", length: "1:32" },
  { title: "Test it in a real editor", length: "1:49" },
  { title: "Share it", length: "1:15" },
];

export const marginNotesVideo = (chapter: number) => `/video/margin-notes/${chapter}.mp4`;
