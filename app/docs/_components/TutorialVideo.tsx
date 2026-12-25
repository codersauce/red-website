"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { marginNotesChapters as chapters, marginNotesVideo } from "../margin-notes";

const media = "/media/tutorials/margin-notes";

/**
 * One player for all chapters. Each chapter is its own file, so nothing after the
 * chosen one is downloaded. Links with data-chapter anywhere on the page play here.
 */
export default function TutorialVideo() {
  const [chapter, setChapter] = useState(1);
  const video = useRef<HTMLVideoElement>(null);
  const playNext = useRef(false);
  const captions = useRef<TextTrackMode>("disabled");

  const play = useCallback((next: number) => {
    const player = video.current;
    if (!player) return;
    captions.current = player.textTracks[0]?.mode ?? "disabled";
    if (player.dataset.chapter === String(next)) {
      player.currentTime = 0;
      void player.play().catch(() => {});
    } else {
      playNext.current = true;
      setChapter(next);
    }
  }, []);

  useEffect(() => {
    const player = video.current;
    if (!player || !playNext.current) return;
    playNext.current = false;
    player.load();
    if (player.textTracks[0]) player.textTracks[0].mode = captions.current;
    // The browser may refuse to start with sound; the controls are there for that.
    void player.play().catch(() => {});
  }, [chapter]);

  useEffect(() => {
    const follow = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a[data-chapter]");
      if (!(link instanceof HTMLElement)) return;
      event.preventDefault();
      video.current?.scrollIntoView({ block: "center" });
      video.current?.focus({ preventScroll: true });
      play(Number(link.dataset.chapter));
    };
    document.addEventListener("click", follow);
    return () => document.removeEventListener("click", follow);
  }, [play]);

  return <div className="tutorial-video" data-doc-ignore>
    <video
      ref={video}
      key="player"
      data-chapter={chapter}
      src={marginNotesVideo(chapter)}
      poster={chapter === 1 ? `${media}/poster.jpg` : undefined}
      preload="none"
      controls
      playsInline
      aria-label={`Chapter ${chapter}: ${chapters[chapter - 1].title}`}
      onEnded={() => { if (chapter < chapters.length) play(chapter + 1); }}
    >
      <track key={chapter} kind="captions" src={`${media}/${chapter}.en.vtt`} srcLang="en" label="English" />
    </video>
    <ol>
      {chapters.map(({ title, length }, index) => <li key={title}>
        <a href={marginNotesVideo(index + 1)} data-chapter={index + 1} aria-current={chapter === index + 1 ? "true" : undefined}>
          <span>{title}</span><time>{length}</time>
        </a>
      </li>)}
    </ol>
  </div>;
}
