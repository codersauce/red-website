# Red and Revide recordings

The 42-second Revide film in `public/_video/launch/` uses a scripted sample project
in the native renderer, Windows and Linux desktop footage, an original score,
and synthetic narration. The English captions match the ree-VYDE cut.
Keep `revide.mp4`, its poster, and `revide.en.vtt` in sync when replacing it.
The short pronunciation clip comes from the same voice track.

## Homepage screenshots

`public/media/agent-terminal.webp` is `docs/images/agent-workflow.jpg` from the
Red repository at v0.18.0, scaled to 1,600 pixels.

## The Flare and terminal film

`public/_video/home/a-flare-terminal.mp4` is the 29-second silent loop in the homepage's
"Say it. Watch it run." section, with `public/media/a-flare-terminal-poster.jpg` as its poster. A
small fireworks program runs in a terminal beside its code and restarts whenever the
file is saved. The film shows three requests to Flare: "open a terminal next to my
file", "comment out the rain and save it" and "give the terminal the whole screen",
then `u`. Keep its accessible label in `worker/design-a.html` in sync when replacing it.

`a-flare-terminal-sound.mp4` has the same picture stream plus the music. The page
loads it only when somebody presses "Play with sound", so replace both files together.
The music was composed for this film and generated entirely with code; it uses no
samples or third-party recordings.

`public/downloads/fireworks.zip` holds the program from the film: `show.py`, `sky.py` and
a short `README.txt`. In `show.py` the rain is still switched on, as at the start of the film. `sky.py` differs from
the film in one condition, so that a show with only the rain keeps raining.

## Terminal recordings

The seven silent MP4 loops in the homepage's feature tabs live in `public/_video/home/`, next to the film `a-flare-terminal`, and their posters in `public/media/`. `a-images` is recorded in Ghostty (see `ghostty/README.md`), the rest with VHS. `a-markdown` is not on the homepage; it is footage for videos and the Markdown docs.
The VHS tapes, reset fixture, capture settings, and postprocessor here are the
editable sources. They were copied from the Red repository's `site/captures/`
prototype on 2026-09-26. The exact Red binary commit used for those original
recordings was not recorded.

| Clip | Scene | Duration | Written guide |
| --- | --- | ---: | --- |
| `a-hero` | Search, multi-cursor edit, undo, file picker | 15.5 s | `/docs/editor/navigation` |
| `a-agent` | Agent repairs token-bucket refill | 19.6 s | `/docs/agent` |
| `a-helix` | Helix mode: select inside a function, split into matches, change both, undo | 17.2 s | `/docs/editor/helix` |
| `a-gitdiff` | Side-by-side `:GitDiff main..feature`, unified rows, read-only preview | 17.7 s | `/docs/git` |
| `a-detach` | Detach and reattach with unsaved work | 14.6 s | `/docs/sessions` |
| `a-markdown` | Rendered Markdown, hidden markup off and on, table source, `gT`, `gx` | 23.2 s | `/docs/editor/markdown` |
| `a-images` | Images in a Markdown buffer (Ghostty, see `ghostty/README.md`) | 21.6 s | `/docs/editor/markdown` |
| `a-explore` | Explore: follow a name, dim to calls, definition and back | 21.2 s | `/docs/editor/explore` |

The homepage gives each silent clip a visible step caption and an accessible
description. The recorded steps themselves are in `tapes/*.tape`. The local
production preview loaded all six videos in Chrome on 2026-09-26. Full frame by
frame behavioral verification of the original recordings remains open; rerecord
after changes to the related Red workflow.

`a-helix` and `a-gitdiff` were recorded on 2026-12-06 with the published Red v0.13.0
release binary (macOS arm64); their key steps were checked frame by frame.

To make new captures, build a current Red binary, install VHS and ffmpeg, and run
from this repository:

```sh
RED_BIN=/absolute/path/to/red captures/record.sh
RED_BIN=/absolute/path/to/red captures/record.sh a-agent
captures/og/render.sh
```

`record.sh` resets a disposable `/tmp/demo` fixture before each take and uses
an isolated `XDG_CONFIG_HOME`. It invokes the logged-in Codex CLI for the Agent
scene, so their output and timing can vary. The tape header
expects Berkeley Mono and Symbols Nerd Font Mono. The social card source in
`og/og.html` uses the local homepage fonts and the three keycaps from
`public/media/launch/`.
