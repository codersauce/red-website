export const releases = [
{
  "version": "v0.18.1",
  "id": "release-v0-18-1",
  "headline": "Your rules apply, and your unsaved text comes back",
  "summary": "Claude Code now follows your Bash rules in Red's terminals too. After a crash, Red tells you that it still has your unsaved text. This release also fixes a folder listing that locked the keyboard, and Revide starts on more Linux systems.",
  "highlights": [
    {
      "id": "claude-bash-rules",
      "title": "Use your Claude Code rules in Red's terminals",
      "description": "Your deny and ask rules for Bash now also apply to the commands that Claude Code runs in Red's terminals, including a shell that you handed over. Red refuses a command that you denied and names the rule when it asks. If it can't tell whether a rule matches, it asks. As in Claude Code, a rule can't see what a script runs. Agents run commands in Red's terminals on macOS and Linux."
    },
    {
      "id": "crash-recovery",
      "title": "Get your unsaved text back after a crash",
      "description": "After a crash, the next start says that red --resume can bring back unsaved text. In Revide it's revide --resume. The command now also finds that text if you started Red normally in between, and it no longer loses scratchpads that you kept from an earlier session."
    },
    {
      "id": "revide-linux",
      "title": "Start Revide on more Linux systems",
      "description": "Revide 0.18.0 didn't start on Debian 12, Debian 13 or Ubuntu 24.04. Revide for Linux now starts on systems with glibc 2.34 or newer, like Red itself."
    },
    {
      "id": "folder-listing",
      "title": "Keep typing in a folder listing",
      "description": "Pressing d, y, c or > in a folder listing no longer locks the keyboard. And when Red finds no definition, it now also shows the problem that the language server reported."
    },
    {
      "id": "shared-terminals",
      "title": "Decide when the agent sees your terminal",
      "description": "If a message that names your terminal has to wait, the agent can read the terminal only once the message is sent. Until then, Ctrl-w Enter in that terminal takes it back. On a very busy computer, the agent no longer misses the last output of a command. If you gave Ctrl-w Tab a command of your own, it now works in terminals that you don't share."
    },
    {
      "id": "detached-sessions",
      "title": "End a detached session cleanly",
      "description": "Quitting in an attached terminal, for example with :wq, no longer reports \"Broken pipe\". red --stop now waits until the session has ended, so you can start it again right away. Detached sessions need macOS or Linux."
    }
  ]
},
{
  "version": "v0.18.0",
  "id": "release-v0-18-0",
  "headline": "Talk to your editor. Watch your agent.",
  "summary": "Red now has terminal windows. Open your shell beside your file, and watch Codex or Claude Code run builds and tests right there. And with Flare, you tell the editor what you want in your own words, and Red does it.",
  "highlights": [
    {
      "id": "terminals",
      "title": "Work with terminals, and share them with your agent",
      "description": "Ctrl-w t opens your shell beside your file, and Ctrl-w [ lets you search and copy its output. On macOS and Linux, Codex and Claude Code run builds, tests and servers in terminals that you can watch. Ctrl-w Enter lets you take over. An agent reads your own shell only when you mention it, and runs commands there only after you hand it over. Your Codex rules apply in these terminals, but your Claude Code rules for Bash don't. Terminals need macOS 13 or later."
    },
    {
      "id": "flare",
      "title": "Tell the editor what you want with Flare",
      "description": "Press Alt-g and say \"open a terminal next to my file\" or \"comment out the main function\". Flare does it, points at it or names the key, and u takes it back. It asks before it saves, deletes or quits. It uses the agent you configured and never sends what is in your files or terminals."
    },
    {
      "id": "agent-pictures",
      "title": "Show pictures to your agent",
      "description": "Paste a screenshot into a message with Ctrl-V, or paste the path of an image. Pictures that you send and that the agent opens appear in the conversation, if your terminal can draw them."
    },
    {
      "id": "long-answers",
      "title": "Find your way through long answers",
      "description": "Your question stays pinned above its answer, and one key takes you to the start or the live end. Drag over text to copy it, and a short notice confirms it."
    },
    {
      "id": "mermaid",
      "title": "See more Mermaid diagrams",
      "description": "Red now draws 15 kinds of Mermaid diagrams as text, in Markdown files and in the agent's conversation."
    },
    {
      "id": "blood",
      "title": "Spill blood over the page",
      "description": "Type :blood and blood runs over your file until the new Blood theme is in place. Your text never changes. Type :blood again to end it."
    },
    {
      "id": "revide-cursor",
      "title": "Pick from six new cursor effects in Revide",
      "description": "Blood, portal, tesla, silk, wake and shatter join the six that were there. They are off by default and only paint, so your text never changes."
    },
    {
      "id": "local-files",
      "title": "Open projects from others more safely",
      "description": "Red now picks pictures, repositories and previews only on your computer or on the network share that your project is on. Flare asks before it follows a link to another computer. We recommend this update to everyone who uses Red on Windows."
    },
    {
      "id": "insert-keys",
      "title": "Use Vim's Insert mode keys",
      "description": "Ctrl-w deletes a word, Ctrl-u deletes back to the start of the line, Ctrl-r inserts a register and Ctrl-c leaves Insert mode, as in Neovim. Escape now also cancels a number that you started to type."
    },
    {
      "id": "suggestions",
      "title": "Get suggestions while a project is still loading",
      "description": "When a language server breaks off a question because a file has changed, Red asks again instead of showing nothing. In large Rust projects, methods after a dot appear much sooner. rust-analyzer uses more memory for that, and the language guide shows how to switch it off."
    },
    {
      "id": "claude-worktrees",
      "title": "Use Claude Code in Git worktrees",
      "description": "If you've told Claude Code to trust a repository, Red now also starts it in that repository's worktrees."
    },
    {
      "id": "reliability",
      "title": "Lose less when something goes wrong",
      "description": "Red keeps running and keeps your unsaved text in many more cases, such as damaged files, stuck language servers and crashes. :LspRestart replaces a language server that got stuck."
    }
  ]
},
{
  "version": "v0.17.0",
  "id": "release-v0-17-0",
  "headline": "Blood is Red",
  "summary": "Open a .blood file and start editing. Red and Revide now include highlighting and indentation for Blood, the new language from Anomaly, and use its language server when Blood is installed.",
  "highlights": [
    {
      "id": "blood",
      "title": "Edit Blood without a language pack",
      "description": "Highlighting, comments and four-space indentation work as soon as you open a .blood file. With the Blood toolchain on PATH, you also get hover, go-to-definition and diagnostics from blood lsp. Blood is pre-alpha, so you can install the blood-language pack when you need a newer grammar."
    },
    {
      "id": "language-setup",
      "title": "Set up a language server from the file",
      "description": "If a language pack's server is missing, click Enable or Set up on the bottom row, or run :LspSetup. Red looks for a server you already have before it offers a download, and you review every download first."
    },
    {
      "id": "picker-mouse",
      "title": "Use the mouse in every picker",
      "description": "Click to select, double-click to accept and scroll the list or preview under the pointer. Every picker now shows what Enter and Esc do, even in a narrow terminal."
    }
  ]
},
{
  "version": "v0.16.3",
  "id": "release-v0-16-3",
  "headline": "Revide keeps itself up to date",
  "summary": "Install Revide 0.16.3 manually once. For future releases, follow download progress in the status line and restart when you’re ready. Red and Revide now share a version number.",
  "highlights": [
    {
      "id": "revide-updates",
      "title": "Keep editing while Revide downloads",
      "description": "A small status line hint shows when an update is available. Click it to see release notes and download progress. Choose Restart & Update when you’re ready or let Revide install on quit."
    },
    {
      "id": "revide-preferences",
      "title": "Choose when to update",
      "description": "Open Settings → General → Software Update to choose automatic installation, downloads only, notifications or manual checks. Use :update to check now. Portable Linux copies keep using their original installation method."
    },
    {
      "id": "revide-version",
      "title": "One version for Red and Revide",
      "description": "Revide now reports the version of the Red editor it includes. Check the version in Settings or run revide --version."
    }
  ]
},
{
  "version": "v0.16.2",
  "id": "release-v0-16-2",
  "headline": "Find a folder without losing your place",
  "summary": "In Red and Revide, Neo-tree brings back the surrounding files when you finish a search. Jumps to the last line keep wrapped text in view, and compatible Rust Glancer builds can show named type links in hover documentation.",
  "highlights": [
    {
      "id": "neotree-search",
      "title": "Jump to a folder in Neo-tree",
      "description": "Press D to find a folder or / to search files and folders. Enter on a folder reveals it in the full tree. Esc restores the previous selection and expanded folders. Use f to keep a filter and Ctrl-x to clear it."
    },
    {
      "id": "wrapped-last-line",
      "title": "Keep wrapped lines in view at the end of a file",
      "description": "With wrapping enabled, press G or use :$ to jump to the last line. Short final lines now appear with the preceding text above them instead of leaving most of the window blank."
    },
    {
      "id": "glancer-hover-navigation",
      "title": "Follow named types with Rust Glancer",
      "description": "With a Rust Glancer build that supports hover actions, press K twice to focus documentation. Select a type and press Enter to jump to its definition. Ctrl-o takes you back."
    }
  ]
},
{
  "version": "v0.16.1",
  "id": "release-v0-16-1",
  "headline": "More reliable code actions and cursor positioning",
  "summary": "Red and Revide now keep your cursor on the same text when an import shifts the code. Completions show the new cursor position immediately, and Rust Glancer can suggest imports when you request code actions.",
  "highlights": [
    {
      "id": "rust-import-actions",
      "title": "Find missing imports with Rust Glancer",
      "description": "Open code actions on an unresolved name. Red now tells the language server you requested actions explicitly, so Rust Glancer can look for imports instead of returning an empty list."
    },
    {
      "id": "workspace-edit-cursor",
      "title": "Keep your place when applying code actions",
      "description": "When an edit adds lines above the cursor, the cursor and view follow the original text. Adding an import no longer leaves you on the previous line."
    },
    {
      "id": "completion-cursor",
      "title": "See the cursor move as soon as you accept a completion",
      "description": "Accept a suggestion and the cursor appears at the new insertion point immediately. You no longer need another keystroke to see where typing will continue."
    }
  ]
},
{
  "version": "v0.16.0",
  "id": "release-v0-16-0",
  "headline": "Explore types from documentation",
  "summary": "In Red and Revide, press K twice to explore the types in a signature. You can also install a missing rust-analyzer from Messages and save unfinished code when formatting fails.",
  "highlights": [
    {
      "id": "hover-navigation",
      "title": "Jump to a type from documentation",
      "description": "Press K to preview documentation and K again to focus it. Select a type with j or k, press Enter to jump and use Ctrl-o to return. If the hover has no links, Red asks the language server for type definitions when supported."
    },
    {
      "id": "rust-analyzer-install",
      "title": "Install rust-analyzer for the right toolchain",
      "description": "When rustup reports a missing rust-analyzer component, select the issue in :messages. Press i to review the command and Y to install it, or y to copy the command. After installation, Red retries failed servers with your current edits."
    },
    {
      "id": "save-unformatted",
      "title": "Save unfinished code",
      "description": "If format on save fails and the buffer is still current, Red saves the unformatted text and warns you. Manual formatting never saves the file. Code action errors and empty results stay visible after the picker closes."
    }
  ]
},
{
  "version": "v0.15.1",
  "id": "release-v0-15-1",
  "headline": "Reopen projects and get language tools working in Revide",
  "summary": "Revide reopens your last project and lets you switch folders in the same window. On macOS, desktop launches find tools from your shell and signed builds can load approved grammar packs.",
  "highlights": [
    {
      "id": "revide-mac-languages",
      "title": "Use your language tools from Finder",
      "description": "Revide checks your login shell for development tools such as Cargo. The signed macOS app can load native grammars you approved in Red. Replacing a grammar still requires fresh approval."
    },
    {
      "id": "revide-reopen",
      "title": "Reopen the last project",
      "description": "Launch Revide without a path to reopen your last project when workspace history is enabled. Press ⌘⇧W on macOS or Ctrl+Shift+W on Windows and Linux to return to the chooser. Pass a dot as the path to open the current folder."
    },
    {
      "id": "language-diagnostics",
      "title": "Find out why navigation failed",
      "description": "Check :messages for the server error and :config-diagnostics for the affected language and grammar. After fixing a missing executable, run :languages reload to retry."
    }
  ]
},
{
  "version": "v0.15.0",
  "id": "release-v0-15-0",
  "headline": "Meet Revide, Red’s desktop preview",
  "summary": "Open a project from your desktop and keep your Red keybindings, plugins and workspace layout. Revide runs Red in a native window on macOS, Windows and Linux. No separate Red installation is required.",
  "highlights": [
    {
      "id": "revide-desktop",
      "title": "Choose a workspace in Revide",
      "description": "Download the Revide package for your platform. Launch it from the desktop to search recent projects by path or Git branch, or drop a folder onto the window. Both Apple Silicon and Intel Mac builds are signed and notarized."
    },
    {
      "id": "python",
      "title": "Edit Python without a language pack",
      "description": "Red and Revide include Python highlighting and indentation for scripts and type stubs. Install Pyright for completion and diagnostics. Black formatting remains opt-in."
    },
    {
      "id": "filetype-detection",
      "title": "Recognize files without extensions",
      "description": "Red and Revide use filenames, paths and file contents to identify more filetypes. An extensionless Ghostty config with a leading comment can now get configuration highlighting."
    },
    {
      "id": "vim-numbers",
      "title": "Adjust numbers in Vim mode",
      "description": "Press Ctrl-A to increment a number or Ctrl-X to decrement it. To turn a column of zeros into a numbered list, select the lines in Visual mode and press g followed by Ctrl-A. One undo restores the whole selection."
    },
    {
      "id": "agent-review",
      "title": "Review agent edits more accurately",
      "description": "Follow, Changes and Agent History agree on line counts when an agent creates a file. Review links reach the last line even when the file has no trailing newline."
    }
  ]
},
{
  "version": "v0.14.0",
  "id": "release-v0-14-0",
  "headline": "Run tests with Claude Code and Codex inside Red",
  "summary": "Ask Claude Code or Codex to run a failing test, fix the bug and run it again. Expand Activity to see the command output, or turn on Follow to watch edits as they happen in Red.",
  "highlights": [
    {
      "id": "claude-code-commands",
      "title": "Run commands with Claude Code",
      "description": "Start Red with red -c agent.backend=claude and press Space A to ask Claude Code to run your tests. Red uses your installed Claude Code CLI, including its tools, hooks and permission settings. Expand Activity to inspect command output."
    },
    {
      "id": "native-codex",
      "title": "Run Codex commands in trusted workspaces",
      "description": "Native Codex is now the default. Red asks for workspace trust before the first native session. Commands follow your Codex policy and can change files outside editor undo. For editor-only sessions, set native_codex = false under [agent]."
    },
    {
      "id": "follow-edits",
      "title": "Follow edits without losing your place",
      "description": "Press Alt-f to follow edits made through Red without moving your cursor. Jump to edited lines from Changes or use :AgentHistory to review and revert editor edits. Native tools work on saved files outside that history."
    },
    {
      "id": "neotree-file-workspace",
      "title": "Open the file tree for another project",
      "description": "When the current file belongs to another project, use :NeoTreeFileWorkspace to reveal it in that project’s tree. Ctrl-e still opens the session tree."
    }
  ]
},
{
  "version": "v0.13.1",
  "id": "release-v0-13-1",
  "headline": "Helix jump history and plugin skills for Claude Code",
  "summary": "Red records more jumps in Helix mode and makes plugin authoring skills available to Claude Code.",
  "highlights": [
    {
      "id": "helix-jumps",
      "title": "Return to earlier locations",
      "description": "The jumplist now tracks link, pane and alternate-buffer jumps in Helix mode."
    }
  ]
},
{
  "version": "v0.13.0",
  "id": "release-v0-13-0",
  "headline": "Helix editing, Claude Code in the Agent pane, and rendered Markdown",
  "summary": "Red v0.13.0 ships an optional Helix editing mode in every build and lets the Agent pane run on Claude Code as well as Codex. Markdown documents render as you read them, and the Git workspace compares revisions side by side. Bundled plugins now run on Lua with an authoring SDK, and Red can follow your terminal between light and dark themes.",
  "highlights": [
    {
      "id": "helix-editing",
      "title": "Edit the Helix way",
      "description": "Every Red build now includes a Helix editing mode, off by default. Set editing_model = \"helix\" in config.toml, or start Red with -c editing_model=helix, to select first and act second: multiple selections, syntax-tree selection with Alt-o and Alt-i, Helix registers, macros and the Space menu. Red checks this mode against Helix 25.07.1 key by key in CI. Vim stays the default, and nothing changes unless you opt in."
    },
    {
      "id": "claude-code-agent",
      "title": "Use Claude Code in the Agent pane",
      "description": "Set backend = \"claude\" in the [agent] section to run the Agent pane on Claude Code 2.1.322 or newer. Red keeps the same safeguards as with Codex: it checks file revisions, attributes edits, and asks before touching a buffer with unsaved work. :AgentModel picks the model and reasoning effort, and :AgentSessions resumes earlier Claude conversations in the same workspace. Codex remains the default, and inline assist and Git commit messages still use Codex."
    },
    {
      "id": "markdown-rendering",
      "title": "Read Markdown as it renders",
      "description": "Markdown documents show GitHub alerts, inline HTML, highlights, sized images, Mermaid diagrams as text and frontmatter tables, and reveal the source where you edit. Space o or :MarkdownOutline opens a searchable heading picker, and :ycb copies a fenced code block without its fences. HTML files and embedded HTML are highlighted with a bundled grammar."
    },
    {
      "id": "git-range-diff",
      "title": "Compare Git revisions side by side",
      "description": ":GitDiff working, :GitDiff staged or a revision range such as :GitDiff main..feature opens a paired diff, optionally limited to paths after --. Press Tab to focus it, v to switch between paired and unified rows, and p to open a read-only preview of either version. Range views never stage or write anything; q returns to the regular dashboard."
    },
    {
      "id": "lua-plugins",
      "title": "Write plugins in Lua",
      "description": "All bundled plugins now run on Lua 5.5, each in its own VM. Red ships an authoring SDK: red plugin api looks up calls, red plugin check, test and try exercise a draft in a disposable editor, and Red generates LuaLS types. Existing Husk plugins keep working, and the Lua versions of the bundled plugins read data their Husk versions saved."
    },
    {
      "id": "terminal-themes",
      "title": "Follow your terminal's light and dark appearance",
      "description": "Press Space t, then Ctrl+t, to pick a light and a dark theme. Red switches between them when the terminal reports an appearance change. A new light version of the red theme is included."
    },
    {
      "id": "tab-stops",
      "title": "Set tab stops and indentation separately",
      "description": "tabstop, shiftwidth, softtabstop, expandtab and variable stops with vartabstop can be set globally, per language, or with -c, so a file can show eight-column tabs and still indent by four. Existing indent_width settings keep working as the default."
    },
    {
      "id": "scratchpads-and-filters",
      "title": "Keep scratchpads and search filters between sessions",
      "description": "Running red without file arguments restores unnamed scratchpads, with their undo history, cursors and splits, for the same directory. Find in Files and the file picker remember their filters per Git checkout, and Reset filters or F6 returns to the defaults."
    }
  ]
},
{
  "version": "v0.12.0",
  "id": "release-v0-12-0",
  "headline": "Find in Files without ripgrep, and new ways to install Red",
  "summary": "Red v0.12.0 bundles FFF for Find in Files, so project-wide search works on a fresh install with nothing else on PATH, and both search pickers now show which filters are on. Red can also be installed with Nix, Scoop, or a DEB or RPM package.",
  "highlights": [
    {
      "id": "bundled-search",
      "title": "Find in Files without ripgrep",
      "description": "Space g searches with FFF built into Red instead of launching rg, so it works on a fresh install with no external tools and an empty process allowlist. A background index skips files that cannot match, ignore rules are checked on every query, and the first matching line appears as soon as it is found. On Red's own checkout on macOS, a typical search completes in 11 ms, against 22 ms with rg. Smart case, regex and literal search, and Unicode-correct jumps to the match all work as before."
    },
    {
      "id": "search-filter-badges",
      "title": "See which search filters are on",
      "description": "When a filter changes what a picker searches, its name appears on the picker's footer line, next to the result count: +hidden and +ignored after Alt-h and Alt-i in Find in Files or Ctrl-e in the file picker, +symlinks after Alt-f, and literal when Alt-r turns regex off. Default settings show nothing, so the footer stays clear until a filter is on."
    },
    {
      "id": "packages",
      "title": "Install with Nix, Scoop, DEB, or RPM",
      "description": "nix run github:codersauce/red runs Red from its flake on Linux and Apple Silicon macOS. On Windows, scoop bucket add codersauce https://github.com/codersauce/red and then scoop install codersauce/red-editor. Each release now includes DEB and RPM packages for x86-64 Linux. These packages install the command as red-editor, so it does not clash with the red command from GNU ed."
    }
  ]
},
{
  "version": "v0.11.1",
  "id": "release-v0-11-1",
  "headline": "Faster cursor movement, and Markdown images that stay put",
  "summary": "Red v0.11.1 is a performance release. Moving the cursor redraws only the rows that changed, and Markdown images already on screen are reused instead of sent to the terminal again while you type and scroll. It also fixes a Windows startup problem and a scrolling edge case.",
  "highlights": [
    {
      "id": "faster-navigation",
      "title": "Faster cursor movement",
      "description": "Indentation guides are reused while the cursor stays in the same scope, and a cursor move redraws only the rows that changed since the last frame. Median latency for moving within the screen fell from 1.76 to 0.98 ms on macOS, and p95 fell from 1.82 to 1.15 ms on Linux. Scrolling p95 on Linux fell from 2.47 to 2.20 ms."
    },
    {
      "id": "markdown-image-reuse",
      "title": "Markdown images stay on screen while you edit",
      "description": "An image already drawn is reused while you type, move the cursor, or scroll, instead of being encoded and sent to the terminal again. In Kitty-protocol terminals, an image entering or leaving the view no longer makes Red upload the others again."
    },
    {
      "id": "fixes",
      "title": "Steadier on Windows and with wrapped lines",
      "description": "On Windows, the terminal's reply to Red's graphics check no longer arrives as keystrokes at startup. With scrolloff set and long lines wrapping, moving into the top margin scrolls up exactly one row."
    }
  ]
},
{
  "version": "v0.11.0",
  "id": "release-v0-11-0",
  "headline": "Markdown that reads like the document, and a new way to explore code",
  "summary": "Red v0.11.0 shows Markdown the way it reads: tables as grids, links without their URLs, and images right in the buffer, while every line stays editable source. Code explore is a new reading mode that follows names, dims a function to the calls that matter, and keeps a trail of where you have been, without sending your code to a model.",
  "highlights": [
    {
      "id": "markdown-reading",
      "title": "Markdown that reads like the document",
      "description": "Pipe tables draw as aligned grids, and link URLs, emphasis markers, and backticks take no space, so paragraphs wrap on the words you see and gj and gk move over them. The file never changes: move onto a line, or enter Insert or Visual mode, and that line shows its raw Markdown. :markdown-tables and :markdown-conceal toggle each split."
    },
    {
      "id": "markdown-images",
      "title": "Images in your Markdown",
      "description": "A line that holds only ![alt](path) shows the picture in the buffer, at full resolution in Kitty, Ghostty, WezTerm, iTerm2, and Sixel terminals, including through Herdr, Zellij, and tmux passthrough, and as smoothed block characters elsewhere. Moving onto the line shows its source above the picture without shifting the text below, and scrolling crops the image instead of squashing it. Set markdown_images to choose the protocol or turn it off."
    },
    {
      "id": "markdown-links",
      "title": "Follow links and tick tasks",
      "description": "gx follows a link to a web page, a local file, a heading, or a file:line reference, and Ctrl-o comes back. Ctrl-w x opens a link in a split beside the document and reuses that split for the next link. gT toggles a task checkbox as one undoable edit."
    },
    {
      "id": "code-explore",
      "title": "Explore code without asking a model",
      "description": "Space e e opens Code explore: a sidebar that follows the cursor with the enclosing function, the name under it, its definition, and its matches. Space e f follows a name, Space e s dims a function to the calls into your project and the system, and Space e d and Space e b jump to a definition and back along a review trail. The error list moved from Space e to Space D."
    },
    {
      "id": "config-overrides",
      "title": "Change any setting for one launch",
      "description": "red -c theme=onedark.json -c languages.rust.indent_width=2 sets dotted keys for a single run, and quotes are optional for plain words. Later flags win, a mistyped key suggests the closest setting, and red --print-config shows the merged result."
    },
    {
      "id": "counted-scrolling",
      "title": "Scrolling that remembers its distance",
      "description": "A count before Ctrl-d or Ctrl-u sets how far later presses move, as in Vim, until the window is resized. Ctrl-y and Alt-e scroll the view one line and leave the cursor in place."
    },
    {
      "id": "steadier-editing",
      "title": "Steadier under failure",
      "description": "A language server that fails or is missing no longer interrupts editing, an update retries when macOS still reports the new binary busy, and a saved Agent conversation is found again on macOS workspaces under /var and /private/var. Intel Mac builds now come from Intel runners."
    }
  ]
},
{
  "version": "v0.10.0",
  "id": "release-v0-10-0",
  "headline": "Pick up any Codex conversation, and updates that install themselves",
  "summary": "Red v0.10.0 keeps Agent conversations going across relaunches, lets you resume or continue any previous Codex session from the Agent pane, and makes agent edits gentler on your work. Updates now install in the background with signed checksums, and copying works over SSH, Herdr, and tmux.",
  "highlights": [
    {
      "id": "agent-sessions",
      "title": "Pick up a previous Codex conversation",
      "description": "Press Alt-s in the Agent pane, or run :AgentSessions, to browse previous Codex sessions from Red, this workspace, or all of Codex, switching with Tab. Type to search titles, then conversation text; Alt-p peeks at the latest exchange. A Red session from this workspace resumes in place, and any other conversation continues in a new thread with its recent history."
    },
    {
      "id": "conversation-continuity",
      "title": "Keep the conversation after a relaunch or a crash",
      "description": "Quitting and reopening Red in a workspace resumes the same Codex thread instead of starting over. If Codex stops in the middle of a reply, the pane keeps what streamed, holds queued follow-ups, and asks whether to retry, continue, or leave it. Only one editor can drive a workspace's conversation at a time."
    },
    {
      "id": "automatic-updates",
      "title": "Install updates in the background",
      "description": "Official standalone installations now install a new stable release in the background, verified like red update, and new sessions use it. Release checksums are signed with minisign, and the updater checks the signature before installing. Set [updates] mode = \"notify\" to install yourself, or \"off\" to stop checking. Homebrew and source builds keep their own update process."
    },
    {
      "id": "agent-edits",
      "title": "Agent edits that respect your work",
      "description": "Agent edits change only the lines they need, so your cursor and view stay put and one u undoes the whole edit. When the agent edits a buffer with unsaved changes, Red asks before saving them. :AgentHistory shows readable diffs across every file the agent touched."
    },
    {
      "id": "agent-pane",
      "title": "An Agent pane that fits your terminal",
      "description": "The Agent pane now opens on the left, beside the file tree, and sizes itself to the terminal; on a narrow one it takes the whole screen while you use it. Sessions, New, and Clear sit under the composer, and a turn that fails on its own offers Retry and Continue."
    },
    {
      "id": "remote-clipboard",
      "title": "Copy over SSH, Herdr, and tmux",
      "description": "Yanks, transcript copies, and plugin clipboard writes reach your local clipboard through OSC 52 when Red runs over SSH, inside Herdr, or in tmux, and use the native clipboard on a local desktop. Set [clipboard] backend to override the choice."
    },
    {
      "id": "messages-inbox",
      "title": "Messages that need your attention",
      "description": ":messages is now an inbox of problems that need you, such as a failed save or a file changed on disk, and each one clears when it is fixed. Routine feedback stays in the status line, and shell and update output moved to :jobs."
    },
    {
      "id": "learn-essentials",
      "title": "Finish the Essentials lessons",
      "description": "All four Essentials lessons in :learn now run, covering editing, finding commands, and saving a practice file. Red remembers your progress, and :learn next, :learn restart, and :learn quit move you through it without touching your project."
    }
  ]
},
{
  "version": "v0.9.1",
  "id": "release-v0-9-1",
  "headline": "More reliable completion, symbol search, and plugins",
  "summary": "Red v0.9.1 fixes completion after punctuation and keeps large language-server results from stopping plugins. It also makes plugin failures easier to diagnose and improves terminal command output.",
  "highlights": [
    {
      "id": "punctuation-completion",
      "title": "Keep member completion working as you type",
      "description": "Typing through a completion and continuing with punctuation preserves the period and requests members after the updated text reaches the language server. Late completion responses no longer discard punctuation or dismiss the new member menu."
    },
    {
      "id": "large-symbol-results",
      "title": "Search large symbol lists without stopping the plugin",
      "description": "Large symbol and reference results are trimmed to fit the receiving plugin's memory budget, with the original count retained for truncated-result messages. Other oversized request results produce a warning rather than stopping the plugin. Shared arrays and maps are counted once against the Husk heap while new copies still respect the limit."
    },
    {
      "id": "plugin-diagnostics",
      "title": "Inspect plugin state and understand startup failures",
      "description": "Run :plugin-status to inspect plugins in the current editor session, including starting, active, disabled, and quarantined states. Startup notices explain pending commands, executable failures retain their cause, and commands from stopped plugins explain why they are unavailable."
    },
    {
      "id": "terminal-output",
      "title": "Read terminal command output more easily",
      "description": "Plugin lists and catalog results use aligned columns measured in terminal display width, including Unicode text. Utility commands share consistent styling, and closed output pipes exit quietly."
    }
  ]
},
{
  "version": "v0.9.0",
  "id": "release-v0-9-0",
  "headline": "TypeScript and ESLint together, plugins in your language",
  "summary": "Red v0.9.0 lets multiple language servers work on the same file and adds a JSON-RPC plugin interface for external programs. JSON Workbench demonstrates the new interface with live jq queries and reviewable document transformations.",
  "highlights": [
    {
      "id": "multiple-language-servers",
      "title": "Use TypeScript and ESLint together",
      "description": "Attach multiple configured language servers to the same document. Diagnostics and code actions are combined, while completion, hover, and navigation use a capable server. Install the server executables and configure ESLint in Red's user config; attachment is automatic afterward. External Prettier formatting keeps its precedence."
    },
    {
      "id": "json-rpc-plugins",
      "title": "Write plugins in your language",
      "description": "Run external plugins as supervised JSON-RPC processes over stdio. Plugins can contribute commands, panels, pickers, statusline content, and revision-checked document edits, with owner-scoped configuration and storage. Existing Husk plugins remain supported."
    },
    {
      "id": "json-workbench",
      "title": "Query and transform JSON with JSON Workbench",
      "description": "Install the example plugin to run jq filters against a pinned document or selection, edit queries with live previews, explore results, and apply or undo checked transformations. Saved query history, result documents, and copying are included. Requires Python 3.9 or newer and jq on PATH; the plugin is installed separately."
    },
    {
      "id": "wasmtime-security-update",
      "title": "Update the WebAssembly runtime",
      "description": "Wasmtime is updated to 48.0.6, addressing the security advisories reported against the previously pinned 48.0.5 release."
    }
  ]
},
  {
    version: "v0.8.2",
    id: "release-v0-8-2",
    headline: "Update Red from your editor or terminal",
    summary: "Red v0.8.2 adds a managed updater for official standalone installations. Daily checks notify you about new stable releases; you choose when to install them.",
    highlights: [
      {
        id: "standalone-updater",
        title: "Update from the editor or terminal",
        description: "Run red update, :update, or Update Red in the command palette for an official standalone installation. The updater verifies the release checksum and candidate binary before replacement. Restart your editing sessions to use the new version."
      },
      {
        id: "daily-update-checks",
        title: "Hear about new releases without unattended installs",
        description: "Red checks for a newer stable release once per day and notifies you. Set [updates] mode = \"off\" to disable automatic checks; manual updates remain available."
      }
    ]
  },
  {
    version: "v0.8.1",
    id: "release-v0-8-1",
    headline: "More room in pickers, reliable save and quit",
    summary: "Red v0.8.1 lets you hide picker previews to see longer result paths. It also waits for an in-progress format-on-save before :wq exits, and updates Wasmtime.",
    highlights: [
      {
        id: "picker-preview-toggle",
        title: "Make room for long paths in pickers",
        description: "Press Alt-p or F4 to hide or restore the preview in file, buffer, and project-search pickers. The query and selected result stay in place."
      },
      {
        id: "format-save-quit",
        title: "Save and quit after formatting finishes",
        description: "When format-on-save is pending, :wq waits for the save to finish before exiting. A failed save or a new edit keeps the editor open."
      }
    ]
  },
  {
    version: "v0.8.0",
    id: "release-v0-8-0",
    headline: "Open a directory, stay in the editor",
    summary: "Red v0.8.0 turns directories into navigable, read-only editor buffers. Start with red ., move through entries with familiar keys, and open files in place. Mouse selection, shebang-based syntax detection, and picker navigation make the rest of the trip easier.",
    highlights: [
      {
        id: "directory-buffers",
        title: "Browse a directory in an editor window",
        description: "Run red . or :e path/to/dir, move with normal editor keys, press Enter to open an entry, and use - to go up. Directory buffers are read-only and can be revisited."
      },
      {
        id: "mouse-selection",
        title: "Select with the mouse, keep editing with Vim keys",
        description: "Drag to make a Visual selection, double-click for a word, triple-click for a line, or quadruple-click for a block. The selection remains available for motions and editing commands."
      },
      {
        id: "shebang-syntax",
        title: "Highlight extensionless scripts from their shebang",
        description: "When a filename has no language match, Red recognizes common shell, Node, Lua, PowerShell, and Husk interpreters from the first line. Language packs can register more."
      },
      {
        id: "picker-control-navigation",
        title: "Move through picker results with Ctrl-n and Ctrl-p",
        description: "Use Ctrl-n for the next result and Ctrl-p for the previous one without changing your search query."
      },
      {
        id: "rust-glancer",
        title: "Try Rust Glancer as an optional language server",
        description: "A documented configuration lets Rust projects use Glancer; rust-analyzer remains the default. Install Glancer separately before switching."
      }
    ]
  }
] as const;
