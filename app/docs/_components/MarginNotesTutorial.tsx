/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import Callout from "./Callout";
import { CodeBlock, InlineCode } from "./Code";
import TutorialVideo from "./TutorialVideo";
import { END, excerpt, marginNotes } from "../examples";
import { marginNotesChapters, marginNotesVideo } from "../margin-notes";
import type { Highlighted } from "./highlight";

const source = "https://github.com/codersauce/red-website/tree/main/examples";
const { steps, init, anchor, manifest, anchorTests, editorTests } = marginNotes;

// CodeBlock props for code highlighted at build time.
const snippet = ({ code, lines }: Highlighted) => ({ children: code, tokens: lines });

// The manifest before chapter 7 adds the second key.
const secondKey = manifest.code.split("\n").findIndex((line) => line.startsWith('"Space L"'));
const firstManifest: Highlighted = {
  code: manifest.code.split("\n").filter((_, index) => index !== secondKey).join("\n"),
  lines: manifest.lines.filter((_, index) => index !== secondKey),
};

// The second command: from the blank line after rows() to refresh().
const list = excerpt(init, "local function rows", "local function refresh");
const listStart = list.code.split("\n").indexOf("red.command {");
const listCommand: Highlighted = { code: list.code.split("\n").slice(listStart).join("\n"), lines: list.lines.slice(listStart) };

function Watch({ chapter }: { chapter: number }) {
  return <p className="tutorial-watch">
    <a href={marginNotesVideo(chapter)} data-chapter={chapter}>Watch this chapter</a> · {marginNotesChapters[chapter - 1].length}
  </p>;
}

export default function MarginNotesTutorial() {
  return <>
    <section>
      <h2 id="what-youll-build">What you'll build</h2>
      <TutorialVideo />
      <p>When you read code, you leave yourself questions. Why is this a <code>usize</code>? What happens at the edge? They end up as comments you have to remember to delete, or in a notes file that goes stale in a day.</p>
      <p><strong>Margin Notes</strong> puts them beside the code instead. Press <kbd>Space</kbd> <kbd>l</kbd>, type a note, and it appears at the end of the line. The file doesn't change, so Git sees nothing. The note is still there tomorrow, and when the code moves, it moves too. <kbd>Space</kbd> <kbd>L</kbd> lists every note in the project.</p>
      <p>The plugin is under 300 lines of Lua, and you'll write it from an empty folder. On the way you'll use commands, dialogs, decorations, storage, events, pickers, and tests. You need Red v0.17.0 and a little programming experience, but no Lua.</p>
      <p>Follow the video, the text, or both. The code is the same: <a href={`${source}/margin-notes`}>the finished plugin</a> and <a href={`${source}/margin-notes-steps`}><code>init.lua</code> after each chapter</a> are on GitHub.</p>
    </section>

    <section>
      <h2 id="first-command">The first command</h2>
      <Watch chapter={2} />
      <p>Lua is built into Red, so there's nothing to install. Next to a project you like to read, create a plugin and delete the example test. You'll write your own later.</p>
      <CodeBlock language="shell">{`red plugin new margin-notes\ncd margin-notes\nrm tests/main.lua`}</CodeBlock>
      <p>Three things matter here: the manifest <code>red-plugin.toml</code> says who the plugin is, <code>init.lua</code> is the plugin, and <code>tests</code> holds the tests. Add a key at the end of the manifest. It's only a default; anyone who installs the plugin can change it.</p>
      <CodeBlock language="toml" title="red-plugin.toml" {...snippet(firstManifest)} />
      <p>Replace everything in <code>init.lua</code>:</p>
      <CodeBlock language="lua" title="init.lua" {...snippet(steps.ask)} />
      <p>A command has a name, which you type after a colon, a title for the command palette, and a function to run. The function receives <code>ctx</code>, the context: your handle on the editor.</p>
      <p>Look at <code>ctx.ui.input</code>. The user may take ten seconds to answer. In many editors you'd pass a callback. In Red, the function pauses on that line, the editor keeps working, and the function continues with the answer. <kbd>Escape</kbd> gives you <code>nil</code>, so the command stops.</p>
      <p>Install the folder by its path. This creates a link rather than a copy, so Red loads the plugin from your working folder. Then open a file in your project:</p>
      <CodeBlock language="shell">{`cd ..\nred plugin install --path margin-notes\ncd your-project\nred src/main.rs`}</CodeBlock>
      <p>Press <kbd>Space</kbd> <kbd>l</kbd>, type <code>hello</code>, and press <kbd>Enter</kbd>. The message line shows <code>You wrote: hello</code>. That's a working plugin.</p>
    </section>

    <section>
      <h2 id="show-the-note">Show the note</h2>
      <Watch chapter={3} />
      <p>A message that disappears isn't a note, so let's put the text on the line. Open the plugin in the same Red with <InlineCode language="red-command">:e ../margin-notes/init.lua</InlineCode>. Red reloads a plugin when you save it, and <kbd>Space</kbd> <kbd>Space</kbd> flips between the plugin and your code.</p>
      <p>Under <code>require</code>, add a name for everything you draw, a list of notes, and a helper that reads the open document:</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.show, "local NAMESPACE", "local function render"))} />
      <p>If a request fails, Red returns <code>nil</code> and an error. Pass both along. If the error reaches Red, Red shows it to the user.</p>
      <p>Below it, add the drawing:</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.show, "local function render", "red.command {"))} />
      <p>A <strong>decoration</strong> is text on the screen that isn't in the file. Its anchor <code>eol</code> is the end of the line. A <strong>sign</strong> is the mark in the gutter that helps you spot notes while scrolling. The color comes from the theme, usually a warm yellow like a sticky note.</p>
      <p>The last two calls matter most. They don't append; they replace everything in the namespace. You never have to remember what was on the screen. You say what should be there now, and Red works out the difference.</p>
      <p>Finally, replace the command's <code>run</code> function:</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.show, "run = function(ctx)"))} />
      <p>Storing the line inside a table called <code>anchor</code> looks like overkill for one number. It earns its place in <a href="#follow-the-line">Follow the line</a>.</p>
      <p>Save, flip back to your code, and add a note. There it is, beside the line.</p>
    </section>

    <section>
      <h2 id="make-it-stay">Make it stay</h2>
      <Watch chapter={4} />
      <p>Quit Red and open the file again. The note is gone, because it lived in a variable. Replace <InlineCode language="lua">{"local notes = {}"}</InlineCode> with storage:</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.save, "-- Storage belongs", "-- The open document"))} />
      <p>Every plugin gets its own storage: a key, a value, and Red writes it to disk. It belongs to the plugin rather than the project, so the current folder goes into the key.</p>
      <p>Why <code>red.array()</code> and not two braces? In Lua, an empty list and an empty object look the same. <code>red.array()</code> says which one you mean when it's written to disk.</p>
      <p>Load the notes at the top of <code>render</code>, before the theme:</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.save, "local notes = load(ctx)", "local theme"))} />
      <p>In the command, load, change, save, and draw. Keeping no second copy between calls means both functions read from the same place.</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.save, "run = function(ctx)"))} />
      <p>At the bottom of the file, draw the notes when the editor is ready:</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.save, 'red.on("editor:ready"', END))} />
      <p>Add a note, quit, and come back. It stayed.</p>
    </section>

    <section>
      <h2 id="follow-the-line">Follow the line</h2>
      <Watch chapter={5} />
      <p>Add two empty lines at the top of the file. The note stays on its old line number, now beside the wrong code, which is worse than no note. So how do you find a line again after an edit?</p>
      <p>The number isn't enough. The text helps, but a file can have fifty closing braces. So remember three things: the line's text, the line before it, and the line after it. Then follow two rules:</p>
      <ol>
        <li>If the same two neighbors are still around the same spot, that's the line, even if its own text changed. You edited it in place.</li>
        <li>Otherwise, search for the same text. Prefer the copy whose neighbors match, then the closest one. If there is none, the line is gone.</li>
      </ol>
      <Callout title="Not perfect">If you delete a line that has an exact copy somewhere else, the note can jump to the copy. For small notes, that's a fair trade.</Callout>
      <h3 id="write-the-anchor">Write the anchor</h3>
      <p>This goes in its own file, because nothing in it talks to the editor. Lines go in, a line number comes out. That makes it easy to think about and easy to test.</p>
      <CodeBlock language="lua" title="anchor.lua" {...snippet(anchor)} />
      <p>Red counts lines from zero and Lua counts from one, which explains the <code>+ 1</code>s. The first <code>if</code> in <code>find</code> handles the notes you've already saved. They know only their line number, so it's trusted once; the next drawing gives them a full anchor. That's why the line was in a table.</p>
      <h3 id="test-the-anchor">Test it before connecting it</h3>
      <p>In these tests, one letter stands for one line, so <code>abc</code> is a file with three lines. <code>follows</code> remembers a line in one version of the file and looks for it in the next.</p>
      <CodeBlock language="lua" title="tests/anchor.lua" {...snippet(anchorTests)} />
      <CodeBlock language="shell">{`cd ..\nred plugin test margin-notes`}</CodeBlock>
      <p>Six tests pass, and none of them needed an editor.</p>
      <h3 id="connect-the-anchor">Connect it to the editor</h3>
      <p>Back in <code>init.lua</code>, require the new file:</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.follow, 'local red = require("red")', "local NAMESPACE"))} />
      <p>Replace <code>read</code> so it also splits the document into lines, and add <code>note_at</code>, which finds the note on a line:</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.follow, "-- The open document", "-- Draw the notes"))} />
      <p>Then replace <code>render</code>:</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.follow, "-- Draw the notes", "red.command {"))} />
      <ul>
        <li><strong>Which files are on the screen?</strong> There can be splits, so ask for the windows and read every file once.</li>
        <li><strong>Where is each note now?</strong> If the anchor finds nothing, draw nothing but keep the note. Undo the deletion, and it comes back.</li>
        <li><strong>Did a line move or change?</strong> Then remember its new surroundings for the next search.</li>
      </ul>
      <p>The command gets smarter too. Replace its <code>run</code> function:</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.follow, "run = function(ctx)"))} />
      <p>If there's already a note on the line, the dialog opens with its text, so one key creates and edits. And while the dialog is open, your function is paused but the editor isn't. Loading the list again afterwards keeps changes made to other notes in the meantime.</p>
      <h3 id="redraw-on-events">Redraw when something changes</h3>
      <p>Replace the event at the bottom:</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.follow, "local function refresh", END))} />
      <p>Typing fires an event for every letter. <code>debounce</code> waits until it's been quiet for 50 milliseconds, and <code>tasks.latest</code> drops an older drawing when a newer one starts.</p>
      <p>Save and try it. Add lines at the top, and the note comes along. Edit the line itself, and the note stays. Delete the line, and it's gone. Undo, and it's back.</p>
    </section>

    <section>
      <h2 id="disappearing-note">The disappearing note</h2>
      <Watch chapter={6} />
      <p>Open the plugin beside your code with <InlineCode language="red-command">:vsplit ../margin-notes/init.lua</InlineCode> and save it without changing anything. The note disappears. Type one letter, and it's back. So the note was saved all along; it just wasn't on the screen. Why?</p>
      <p>When you save, Red loads the new version of the plugin and cleans up after the old one, decorations included. The new version waits for <code>editor:ready</code>, but the editor has been ready for ten minutes. That event isn't coming again.</p>
      <p>What you want is "whenever this plugin starts". Replace the <code>editor:ready</code> line with the <code>activate</code> hook:</p>
      <CodeBlock language="lua" {...snippet(excerpt(steps.reload, "-- Runs at startup", END))} />
      <p>Save twice. The note blinks and comes back each time: the old version leaves, and the new one draws.</p>
      <Callout title="Experiment without fear">Red checks a new version before using it. If you save something broken, such as <InlineCode language="lua">local x = = 1</InlineCode>, the last working version keeps running.</Callout>
    </section>

    <section>
      <h2 id="list-all-notes">All notes in one list</h2>
      <Watch chapter={7} />
      <p>Add a few notes in different files. To find them again, build a list. Above <code>refresh</code>, turn the notes into rows:</p>
      <CodeBlock language="lua" {...snippet(excerpt(init, "local function rows"))} />
      <p>Each row has an ID, a label, and an annotation, here the file and line. <code>data</code> is whatever you want back later, so pass the whole note. With a <code>preview</code>, Red shows the code around the line. For a file outside this folder, <code>strip_prefix</code> returns nothing, and the row shows the full path.</p>
      <p>Below it, add the second command:</p>
      <CodeBlock language="lua" {...snippet(listCommand)} />
      <p>Its scope is <code>global</code>, so it also works when a side panel has the focus. <code>selected</code> opens the file at the note. <kbd>Ctrl-d</kbd> is an action of your own: it removes the note, saves, and gives the picker its new rows. The picker stays open, so you can clean up several notes in a row.</p>
      <p>Add the second key to the manifest, then restart Red so it picks up the key:</p>
      <CodeBlock language="toml" title="red-plugin.toml" {...snippet(excerpt(manifest, "[keymaps.normal]", END))} />
      <p>Press <kbd>Space</kbd> <kbd>L</kbd>, type a few letters, and press <kbd>Enter</kbd> to jump to a note.</p>
    </section>

    <section>
      <h2 id="test-in-a-real-editor">Test it in a real editor</h2>
      <Watch chapter={8} />
      <p>The bug with the disappearing note wasn't in the anchor. It was between the plugin and the editor, and you can test that too. <code>t:run</code> starts a real Red without a window. Give it a file, a command, and the keys to press, and it returns what's on the screen.</p>
      <CodeBlock language="lua" title="tests/editor.lua" {...snippet(editorTests)} />
      <p>The first test checks the promise of the whole plugin: the note is on the screen, and the file is unchanged. The second one is the bug: add a note, reload the plugin, and advance the clock by 50 milliseconds. The test controls the clock, so it doesn't really wait.</p>
      <CodeBlock language="shell">red plugin test margin-notes</CodeBlock>
      <p>All eleven tests pass. But would the reload test catch the mistake? Put <InlineCode language="lua">red.on("editor:ready", refresh)</InlineCode> back in place of the <code>activate</code> hook and run them again. "notes survive a reload" fails. Good: a test you've never seen fail is only a guess. Restore the hook, and all eleven pass.</p>
    </section>

    <section>
      <h2 id="share-it">Share it</h2>
      <Watch chapter={9} />
      <p>That's the whole plugin: a manifest, two Lua files, and two test files. Push the folder to GitHub, and anyone can install it with one line:</p>
      <CodeBlock language="shell">red plugin install your-name/margin-notes</CodeBlock>
      <Callout title="One honest limit">If you move a line and change it, then quit without saving, the note may not find its way back. It stays in the list, but not beside the code.</Callout>
      <h3 id="go-further">Go further</h3>
      <ul>
        <li>Give each note a color.</li>
        <li>Add a command that jumps to the next note in the file.</li>
        <li>In the list, mark notes whose line is gone.</li>
      </ul>
      <p>You've already seen everything you need for all three. When you need something new, ask Red. The answers match your installed version:</p>
      <CodeBlock language="shell">{`red plugin api search 'picker'\nred plugin example\nred plugin example picker`}</CodeBlock>
      <p><Link href="/docs/plugins/lua">Write a Lua plugin</Link> covers the rest of the SDK, including types in your editor, limits, and trust.</p>
    </section>
  </>;
}
