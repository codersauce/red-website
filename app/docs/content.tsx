/* eslint-disable react/no-unescaped-entities */

import type { ReactNode } from "react";
import Link from "next/link";
import Callout from "./_components/Callout";
import { CodeBlock, InlineCode } from "./_components/Code";
import HighlightedInstallPicker from "./_components/HighlightedInstallPicker";

import AgentDocs from "./_components/AgentDocs";
import ForAgents from "./_components/ForAgents";
import JsonRpcGuide from "./_components/JsonRpcGuide";
import MarginNotesTutorial from "./_components/MarginNotesTutorial";
import { AddLanguage, SupportedLanguages } from "./_components/LanguageGuides";
import { docMetadata, type DocMetadata } from "./manifest";
import { installerSourceCommit, releaseVersion } from "../installers.generated";
import { revideDownloads } from "../install-methods";
export { docNavigation, type DocPageId } from "./manifest";

const desktop = revideDownloads(releaseVersion);

export type DocPageDefinition = DocMetadata & {
  render: (context: { origin: string }) => ReactNode;
};

export const docPages: DocPageDefinition[] = [
  {
    ...docMetadata("install"),
    render: ({ origin }) => <>
      <section>
        <h2 id="choose-an-installation-method">Choose an installation method</h2>
        <p>The install scripts support Apple Silicon and Intel Macs, x86-64 glibc Linux, and 64-bit x86-64 Windows. Homebrew is also available on macOS and Linux. From Red v0.12.0, Nix, Scoop, and DEB and RPM packages are available too; see <a className="text-link" href="#install-with-a-package-manager">Install with a package manager</a>.</p>
        <HighlightedInstallPicker origin={origin} wide />
        <h3 id="revide">Revide desktop preview</h3>
        <p>Revide runs Red in a native window. Download one package below. No separate terminal editor installation is required.</p>
        <ul>
          <li>macOS · <a className="text-link" href={desktop.appleSilicon}>Apple Silicon</a> or <a className="text-link" href={desktop.macIntel}>Intel</a>. Unzip the signed, notarized app and move it to Applications.</li>
          <li><a className="text-link" href={desktop.windowsX64}>Windows x64 installer</a>. The installer has no Authenticode signature.</li>
          <li><a className="text-link" href={desktop.linuxX64}>Linux x86_64 archive</a>. From v0.18.1, Revide needs glibc 2.34 or later; v0.18.0 needs 2.43. Extract it and run <code>sh install-linux.sh</code> for automatic updates. Add <code>~/.local/bin</code> to your PATH. For a portable copy, run <code>./usr/bin/revide --chooser</code> directly.</li>
        </ul>
        <p>Verify the download against the signed checksums on the <a className="text-link" href={`https://github.com/codersauce/red/releases/tag/${releaseVersion}`}>release page</a>. Launch Revide from the desktop to choose a recent project or drop a folder onto the window. If you have an earlier version, install Revide 0.16.3 manually once. See <Link href="/docs/getting-started/updating#update-revide">Update Revide</Link> for future releases.</p>
      </section>

      <section>
        <h2 id="what-the-installer-does">What the installer does</h2>
        <p>The shell and PowerShell installers download the release archive for your platform, compare it with the published SHA-256 checksum, install the binary, and run Red&apos;s self-check. They also enable managed updates for your standalone installation.</p>
        <p>Already have Red? See <Link href="/docs/getting-started/updating">Update Red</Link> for manual updates and migrating an older installation.</p>
        <ul>
          <li>On macOS and Linux, the default destination is <code>~/.local/bin/red</code>.</li>
          <li>On Windows, the default destination is <code>%LOCALAPPDATA%\Programs\Red\bin\red.exe</code>. The installer adds that directory to your user PATH.</li>
        </ul>
        <Callout title="Linux support">The release archive and the DEB and RPM packages target x86-64 glibc Linux. On ARM64 Linux, use the Nix flake. musl-based distributions currently require a source build.</Callout>
      </section>

      <section>
        <h2 id="install-with-a-package-manager">Install with a package manager</h2>
        <p>These packages install the command as <code>red-editor</code>, because other software already uses the name <code>red</code> in those ecosystems. Wherever these guides show <InlineCode language="shell">red</InlineCode>, run <InlineCode language="shell">red-editor</InlineCode> instead. Homebrew and the install scripts still install <code>red</code>.</p>
        <h3>Nix</h3>
        <p>Run Red directly from its repository, or add the <code>red-editor</code> command to your profile. The flake supports x86-64 Linux, ARM64 Linux, and Apple Silicon macOS.</p>
        <CodeBlock language="shell">{`nix run github:codersauce/red\nnix profile add github:codersauce/red`}</CodeBlock>
        <h3>Scoop</h3>
        <CodeBlock language="powershell">{`scoop bucket add codersauce https://github.com/codersauce/red\nscoop install codersauce/red-editor`}</CodeBlock>
        <h3>DEB and RPM</h3>
        <p>Download the x86-64 package from a <a className="text-link" href="https://github.com/codersauce/red/releases" target="_blank" rel="noreferrer">Red release</a> that includes it, then install the file. Both packages need glibc 2.34 or later.</p>
        <CodeBlock language="shell">{`# Debian and Ubuntu\nsudo apt install ./red-editor_*_amd64.deb\n# Fedora\nsudo dnf install ./red-editor-*.x86_64.rpm`}</CodeBlock>
        <p>Upgrade packaged installations with the same package manager. Red&apos;s standalone updater doesn&apos;t replace them.</p>
      </section>

      <section>
        <h2 id="check-the-installation">Check the installation</h2>
        <p>Open a new terminal if the <InlineCode language="shell">red</InlineCode> command is not available immediately, then run:</p>
        <CodeBlock language="shell">{`red --version\nred --self-check`}</CodeBlock>
        <p>With a Nix, Scoop, DEB, or RPM installation, run the same checks with <InlineCode language="shell">red-editor</InlineCode>. The self-check lists the bundled plugins and finishes with <code>red self-check ok</code>. Agent support is optional and has its own setup check. It needs either Codex or Claude Code; see <Link href="/docs/agent">Agent and inline assist</Link>.</p>
      </section>

      <section>
        <h2 id="open-a-project">Open a project</h2>
        <CodeBlock language="shell">red -r path/to/project</CodeBlock>
        <p>Red works without a configuration file. The default configuration, plugins, and themes are embedded in the binary.</p>
        <p><Link className="text-link" href="/docs/getting-started/first-session">Continue with your first session</Link></p>
      </section>
    </>,
  },
  {
    ...docMetadata("updating"),
    render: ({ origin }) => <>
      <section>
        <h2 id="check-and-install-a-release">Check and install a release</h2>
        <p>Official standalone installations support macOS Intel and Apple Silicon, x86-64 glibc Linux, and x86-64 Windows. Check for a newer stable release without changing your executable:</p>
        <CodeBlock language="shell">red update --check</CodeBlock>
        <p>Install the latest stable release:</p>
        <CodeBlock language="shell">red update</CodeBlock>
        <p>Inside the editor, run <kbd>:update</kbd> or choose <strong>Update Red</strong> in the command palette. You can continue editing while the update worker runs.</p>
        <p>The updater verifies the archive's published SHA-256 checksum, candidate version, and bundled runtime before replacing the executable. From Red v0.10.0, it also checks the release's minisign signature on that checksum list first, so a release whose checksums were changed after signing is refused. Restart your editing sessions to use the new version. If a detached session is active, save and stop it before updating.</p>
      </section>
      <section>
        <h2 id="update-revide">Update Revide</h2>
        <p>Starting with 0.16.3, Revide checks daily for stable releases. Click the status line hint to see release notes or download progress. Save your work, then choose <strong>Restart &amp; Update</strong> or let Revide install on quit. Closing a project leaves the app running.</p>
        <p>Choose <strong>Settings → General → Software Update</strong> to install on quit, download only, receive notifications or turn off automatic checks. Run <kbd>:update</kbd> to check now. Revide and the terminal editor have separate settings.</p>
        <p>Use a writable Applications folder on macOS, the default per-user installer on Windows or the managed Linux install. For a portable Linux copy, download and extract the new release manually.</p>
      </section>
      <section>
        <h2 id="migrate-an-older-standalone-installation">Migrate an older standalone installation</h2>
        <p>If you installed Red before v0.8.2, extracted an archive manually, or see an unmanaged-installation message, rerun the official installer once into your existing directory. It writes the installation receipt and lock file needed for managed updates. Save and close Red first, including detached sessions.</p>
        <h3>macOS and Linux</h3>
        <p>Use your existing install directory. This example uses the default <code>~/.local/bin</code>:</p>
        <CodeBlock language="shell">{`curl --proto '=https' --tlsv1.2 -fsSL ${origin}/install.sh -o /tmp/red-install.sh\nRED_INSTALL_DIR="$HOME/.local/bin" sh /tmp/red-install.sh`}</CodeBlock>
        <h3>Windows</h3>
        <p>Replace <InlineCode language="powershell">-InstallDir</InlineCode> if you use a directory other than the default:</p>
        <CodeBlock language="powershell">{`$installer = Join-Path $env:TEMP "red-install.ps1"\nInvoke-WebRequest ${origin}/install.ps1 -OutFile $installer\n& $installer -InstallDir (Join-Path $env:LOCALAPPDATA "Programs\\Red\\bin")`}</CodeBlock>
        <p>Run <InlineCode language="shell">red --version</InlineCode> and <InlineCode language="shell">red update --check</InlineCode> to verify your installation.</p>
      </section>
      <section>
        <h2 id="homebrew-packages-and-source-builds">Homebrew, packages, and source builds</h2>
        <p>For Homebrew, run:</p>
        <CodeBlock language="shell">{`brew update\nbrew upgrade codersauce/tap/red`}</CodeBlock>
        <p>For Scoop, run:</p>
        <CodeBlock language="powershell">scoop update red-editor</CodeBlock>
        <p>Upgrade Nix, DEB, and RPM installations with the same package manager you installed them with. Source builds use your existing build and install process. The standalone updater refuses to replace executables it doesn't own.</p>
      </section>
      <section>
        <h2 id="choose-when-updates-install">Choose when updates install</h2>
        <Callout title="Available in Red v0.10.0 and later">Red v0.10.0 and later install updates in the background by default. Red v0.9.1 and earlier only notify you.</Callout>
        <p>Red checks for a newer stable release at most once per day. By default it installs that release in the background, with the same verification as <InlineCode language="shell">red update</InlineCode>, and tells you to restart. Sessions that are already running keep their version until you restart them.</p>
        <p>If another update or a detached session holds the installation, Red tries again at the next day's check. If an automatic installation fails, Red shows a warning, keeps the current version, and tries again the next day. Homebrew, package-manager, and source builds aren't replaced; Red only tells you a release is available.</p>
        <p>To choose when updates install, set <code>mode</code> in <code>~/.config/red/config.toml</code> and restart Red. Use <code>"notify"</code> to only announce new releases, or <code>"off"</code> to stop checking:</p>
        <CodeBlock language="toml">{`[updates]\nmode = "notify" # "auto" (default), "notify", or "off"`}</CodeBlock>
        <p><InlineCode language="shell">red update --check</InlineCode>, <InlineCode language="shell">red update</InlineCode>, and <kbd>:update</kbd> remain available in every mode, including <code>mode = "off"</code>.</p>
      </section>
      <section>
        <h2 id="verify-a-release-yourself">Verify a release yourself</h2>
        <p>From Red v0.10.0, each release publishes <code>SHA256SUMS.txt</code> and its minisign signature, <code>SHA256SUMS.txt.minisig</code>. Download both next to the archive, save <a className="text-link" href={`https://github.com/codersauce/red/blob/${installerSourceCommit}/install/release-signing.pub`} target="_blank" rel="noreferrer">Red's release public key</a> as <code>release-signing.pub</code>, and run:</p>
        <CodeBlock language="shell">{`minisign -Vm SHA256SUMS.txt -p release-signing.pub\nshasum -a 256 -c SHA256SUMS.txt --ignore-missing`}</CodeBlock>
        <p><Link className="text-link" href="/docs/getting-started/first-session">Continue with your first session</Link></p>
      </section>
    </>,
  },
  {
    ...docMetadata("first-session"),
    render: () => <>
      <section>
        <h2 id="start-red">Start Red</h2>
        <p>Open a file, or set the workspace root explicitly:</p>
        <CodeBlock language="shell">{`red src/main.rs\nred -r path/to/project`}</CodeBlock>
        <p>The first interactive launch opens Red&apos;s welcome screen. Press <kbd>Esc</kbd> to enter the editor, or start the guided tour. The tour uses a disposable practice buffer and simulated Git and Agent screens; it doesn&apos;t change your repository or start Codex.</p>
        <CodeBlock language="red-command">{`:tutorial\n:tutorial quick`}</CodeBlock>
      </section>

      <section>
        <h2 id="edit-and-save-a-file">Edit and save a file</h2>
        <ol className="docs-steps">
          <li><span>1</span><div><strong>Find a file.</strong><p>Press <kbd>Ctrl-p</kbd>, type part of its name, and press <kbd>Enter</kbd>.</p></div></li>
          <li><span>2</span><div><strong>Enter Insert mode.</strong><p>Press <kbd>i</kbd> and type your change. Press <kbd>Esc</kbd> to return to Normal mode.</p></div></li>
          <li><span>3</span><div><strong>Save.</strong><p>Type <kbd>:w</kbd> and press <kbd>Enter</kbd>.</p></div></li>
          <li><span>4</span><div><strong>Leave Red.</strong><p>Type <kbd>:q</kbd> and press <kbd>Enter</kbd>. Use <kbd>:wq</kbd> to save and quit in one command.</p></div></li>
        </ol>
      </section>

      <section>
        <h2 id="know-which-mode-you-are-in">Know which mode you are in</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Mode</th><th>Enter with</th><th>Use it for</th></tr></thead>
          <tbody>
            <tr><td>Normal</td><td><kbd>Esc</kbd></td><td>Navigation and editing commands</td></tr>
            <tr><td>Insert</td><td><kbd>i</kbd>, <kbd>a</kbd>, or <kbd>o</kbd></td><td>Typing text</td></tr>
            <tr><td>Visual</td><td><kbd>v</kbd>, <kbd>V</kbd>, or <kbd>Ctrl-v</kbd></td><td>Selecting text</td></tr>
            <tr><td>Command</td><td><kbd>:</kbd></td><td>Named editor commands</td></tr>
          </tbody>
        </table></div>
        <p>These are Red&apos;s default Vim-style modes. From Red v0.13.0, you can switch document editing to Helix keys instead; see <Link href="/docs/editor/helix">Edit with Helix keys</Link>.</p>
      </section>

      <section>
        <h2 id="find-the-next-command">Find the next command</h2>
        <p>Press <kbd>Space ?</kbd> to open the command palette. It shows available commands, descriptions, and active keybindings. Press <kbd>F1</kbd> for keyboard help in the current editor, pane, or dialog.</p>
        <div className="docs-key-grid">
          <div><kbd>Ctrl-p</kbd><span>Find a project file</span></div>
          <div><kbd>Ctrl-e</kbd><span>Open the file tree</span></div>
          <div><kbd>Space g</kbd><span>Search project text</span></div>
          <div><kbd>Space G</kbd><span>Open the Git workspace</span></div>
          <div><kbd>Space t</kbd><span>Browse themes</span></div>
          <div><kbd>Space m</kbd><span>Open messages</span></div>
        </div>
      </section>
    </>,
  },
  { ...docMetadata("agent-docs"), render: () => <AgentDocs /> },
  { ...docMetadata("for-agents"), render: () => <ForAgents /> },
  {
    ...docMetadata("navigation"),
    render: () => <>
      <section>
        <h2 id="open-files-and-projects">Open files and projects</h2>
        <CodeBlock language="shell">{`red src/main.rs\nred src/main.rs src/lib.rs\nred -r path/to/project src/main.rs`}</CodeBlock>
        <p>The <InlineCode language="shell">-r</InlineCode> option sets the workspace root explicitly. Inside Red, press <kbd>Ctrl-p</kbd> for the file picker, <kbd>Ctrl-j</kbd> or <kbd>Space b</kbd> for open buffers, and <kbd>Ctrl-e</kbd> for the file tree.</p>
        <p>Add a line number to a file-picker query to open that location. For example, <code>render:240</code> opens the selected matching file at line 240.</p>
        <p>Press <kbd>Alt-p</kbd> or <kbd>F4</kbd> in the file, buffer, or project-search picker to hide or restore its preview. Your query and selection stay in place while long paths get more room.</p>
      </section>

      <section>
        <h2 id="move-in-normal-mode">Move in Normal mode</h2>
        <div className="docs-key-grid">
          <div><kbd>h j k l</kbd><span>Move left, down, up, and right</span></div>
          <div><kbd>w b e</kbd><span>Move by word</span></div>
          <div><kbd>0 ^ $</kbd><span>Move to line boundaries</span></div>
          <div><kbd>gg / G</kbd><span>Move to the first or last line</span></div>
          <div><kbd>Ctrl-u / Ctrl-d</kbd><span>Move half a page</span></div>
          <div><kbd>Ctrl-o / Ctrl-i</kbd><span>Move backward or forward through jumps</span></div>
        </div>
        <p>Use <kbd>gj</kbd> and <kbd>gk</kbd> to move by displayed rows when long lines wrap.</p>
      </section>

      <section>
        <h2 id="edit-with-motions">Edit with motions</h2>
        <p>Operators combine with motions and text objects. <kbd>dw</kbd> deletes a word, <kbd>ci(</kbd> changes inside parentheses, and <kbd>y$</kbd> copies to the end of the line. Counts work with supported actions: <kbd>3dw</kbd> deletes three words.</p>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Keys</th><th>Result</th></tr></thead>
          <tbody>
            <tr><td><kbd>i</kbd>, <kbd>a</kbd>, <kbd>o</kbd></td><td>Enter Insert mode at common positions</td></tr>
            <tr><td><kbd>x</kbd>, <kbd>dd</kbd>, <kbd>D</kbd></td><td>Delete a character, line, or to line end</td></tr>
            <tr><td><kbd>u</kbd>, <kbd>Ctrl-r</kbd></td><td>Undo and redo</td></tr>
            <tr><td><kbd>p</kbd>, <kbd>P</kbd></td><td>Paste after or before the cursor</td></tr>
            <tr><td><kbd>.</kbd></td><td>Repeat the last completed change</td></tr>
            <tr><td><kbd>:w</kbd>, <kbd>:wa</kbd></td><td>Save the current file or all modified files</td></tr>
          </tbody>
        </table></div>
      </section>

      <section>
        <h2 id="use-syntax-aware-movement">Use syntax-aware movement</h2>
        <p>When the current language supplies structural queries, <kbd>]f</kbd> and <kbd>[f</kbd> move between functions, <kbd>]c</kbd> and <kbd>[c</kbd> move between classes, and <kbd>]m</kbd> and <kbd>[m</kbd> move between calls. Use <kbd>af</kbd>, <kbd>if</kbd>, <kbd>ac</kbd>, <kbd>ic</kbd>, <kbd>am</kbd>, or <kbd>im</kbd> as Visual selections or operator targets.</p>
      </section>

      <section>
        <h2 id="edit-repeated-text-with-multiple-cursors">Edit repeated text with multiple cursors</h2>
        <p>Press <kbd>Ctrl-n</kbd> on a word to select it, then press it again to add the next occurrence. Use <kbd>q</kbd> to skip one match, <kbd>Q</kbd> to remove the active selection, and <kbd>n</kbd> or <kbd>N</kbd> to move through matches. Press <kbd>c</kbd>, type the replacement, and press <kbd>Esc</kbd>; one <kbd>u</kbd> undoes the complete multi-cursor edit.</p>
        <p><kbd>Ctrl-Up</kbd> and <kbd>Ctrl-Down</kbd> add vertical cursors while preserving display columns across tabs and spaces.</p>
        <p>The keys on this page are Red&apos;s default Vim editing model. To select first and act second with Helix keys, see <Link href="/docs/editor/helix">Edit with Helix keys</Link>.</p>
      </section>
    </>,
  },
  {
    ...docMetadata("helix"),
    render: () => <>
      <section>
        <h2 id="turn-on-helix-editing">Turn on Helix editing</h2>
        <Callout title="Vim stays the default">Every Red build from v0.13.0 includes Helix editing, turned off. Nothing changes unless you opt in.</Callout>
        <p>Add this to <code>config.toml</code> and restart Red:</p>
        <CodeBlock language="toml">editing_model = "helix"</CodeBlock>
        <p>Or try it for one session:</p>
        <CodeBlock language="shell">red -c editing_model=helix</CodeBlock>
        <p>The editing model applies to every window and changes only after a restart. Remove the line, or set <InlineCode language="toml">editing_model = &quot;vim&quot;</InlineCode>, to go back.</p>
      </section>

      <section>
        <h2 id="what-changes">What changes</h2>
        <p>Document windows follow Helix 25.07.1: select first, then act. That covers multiple selections, <kbd>m</kbd> matching and text objects, <kbd>g</kbd> goto, syntax-tree selection with <kbd>Alt-o</kbd> and <kbd>Alt-i</kbd>, Helix registers and macros, <kbd>Space</kbd> pickers and clipboard commands, and <kbd>Ctrl-w</kbd> window commands. Helix typed commands such as <kbd>:sort</kbd>, <kbd>:reflow</kbd>, <kbd>:pipe</kbd>, <kbd>:insert-output</kbd>, <kbd>:earlier</kbd>, and <kbd>:later</kbd> run from the command line.</p>
        <p>Red&apos;s own pickers, file tree, Git workspace, and Agent pane keep working, and the Space menu opens them:</p>
        <div className="docs-key-grid">
          <div><kbd>Space f</kbd><span>Find a file</span></div>
          <div><kbd>Space b</kbd><span>Open buffers</span></div>
          <div><kbd>Space /</kbd><span>Find in Files</span></div>
          <div><kbd>Space e / Space E</kbd><span>File tree, or the tree at the current file&apos;s directory</span></div>
          <div><kbd>Space G</kbd><span>Open the Git workspace</span></div>
          <div><kbd>Space A</kbd><span>Open the Agent pane</span></div>
          <div><kbd>Space i</kbd><span>Inline assist</span></div>
          <div><kbd>Space y / Space p</kbd><span>Copy to or paste from the system clipboard</span></div>
          <div><kbd>Space t</kbd><span>Browse themes</span></div>
          <div><kbd>Space ?</kbd><span>Open the command palette</span></div>
        </div>
        <p>Code explore moves to the <kbd>Space o</kbd> group, so <kbd>Space o e</kbd> opens its sidebar.</p>
      </section>

      <section>
        <h2 id="how-closely-it-matches-helix">How closely it matches Helix</h2>
        <p>Red checks Helix mode against a pinned Helix 25.07.1 build in CI, comparing selections, text, mode, and registers after each key. Intentional differences include Red&apos;s own file pickers and file tree in place of Helix&apos;s.</p>
        <p>Vim users can keep reading <Link href="/docs/editor/navigation">Navigate and edit</Link> and the <Link href="/docs/reference/vim">Vim compatibility</Link> reference; neither changes when Helix mode is off.</p>
      </section>

      <section>
        <h2 id="build-from-source-without-helix">Build from source without Helix</h2>
        <p>Release builds and a plain <InlineCode language="shell">cargo build</InlineCode> include Helix editing. <InlineCode language="shell">cargo build --no-default-features</InlineCode> leaves it out. That build reports an error when the configuration selects Helix instead of falling back to Vim.</p>
      </section>
    </>,
  },
  {
    ...docMetadata("search"),
    render: () => <>
      <section>
        <h2 id="search-the-current-buffer">Search the current buffer</h2>
        <div className="docs-key-grid">
          <div><kbd>/</kbd><span>Search forward with a live preview</span></div>
          <div><kbd>?</kbd><span>Search backward</span></div>
          <div><kbd>n / N</kbd><span>Repeat in the same or opposite direction</span></div>
          <div><kbd>*</kbd><span>Search for the word under the cursor</span></div>
          <div><kbd>:noh</kbd><span>Clear search highlighting</span></div>
        </div>
        <p>Search patterns use Rust regular-expression syntax. Search history is shared between <kbd>/</kbd> and <kbd>?</kbd> and persists across restarts. In the search and <kbd>:</kbd> prompts, <kbd>Left</kbd> and <kbd>Right</kbd> move the caret, so you can fix a typo without retyping the pattern.</p>
      </section>

      <section>
        <h2 id="search-the-project">Search the project</h2>
        <p>Press <kbd>Space g</kbd> to open Find in Files. Type a query, move through matches with the arrow keys or <kbd>Ctrl-n</kbd>/<kbd>Ctrl-p</kbd>, and press <kbd>Enter</kbd> to open a result.</p>
        <Callout title="No ripgrep needed from Red v0.12.0">Find in Files uses Red&apos;s bundled FFF index, so it works out of the box without <InlineCode language="shell">rg</InlineCode> on <code>PATH</code>. You can remove an existing <code>plugin_config.project_search.backend</code> setting.</Callout>
      </section>

      <section>
        <h2 id="filter-project-search">Filter project search</h2>
        <div className="docs-key-grid">
          <div><kbd>Alt-r</kbd><span>Switch between regex and literal search</span></div>
          <div><kbd>Alt-h</kbd><span>Include hidden files</span></div>
          <div><kbd>Alt-i</kbd><span>Include ignored files</span></div>
          <div><kbd>Alt-f</kbd><span>Follow symbolic links</span></div>
          <div><kbd>Ctrl-e</kbd><span>Include hidden and ignored files together</span></div>
          <div><kbd>F6</kbd><span>Reset filters to the defaults</span></div>
        </div>
        <p>Active filters appear as badges at the start of the picker&apos;s divider: <code>+hidden</code>, <code>+ignored</code>, <code>+symlinks</code>, and <code>literal</code>. With the default filters, the divider shows no badges. In the file picker, <kbd>Ctrl-e</kbd> toggles hidden and ignored files and shows the same badges.</p>
        <p>From Red v0.13.0, Find in Files and the file picker each remember their own filters across restarts. Folders in the same Git checkout share those settings, linked worktrees keep their own, and outside Git they follow the search folder. Click <strong>Reset filters</strong> or press <kbd>F6</kbd> to restore the current picker&apos;s defaults; your query stays in place.</p>
      </section>

      <section>
        <h2 id="search-the-file-tree">Search the file tree</h2>
        <p>Press <kbd>Ctrl-e</kbd> to open the file tree, then <kbd>/</kbd> to search paths recursively. <kbd>Enter</kbd> opens a file or reveals a directory, <kbd>Ctrl-Enter</kbd> reveals without opening, and <kbd>Esc</kbd> restores the tree. Press <kbd>D</kbd> to search only directories, <kbd>f</kbd> to keep a filter, and <kbd>Ctrl-x</kbd> to clear it.</p>
      </section>

      <section>
        <h2 id="replace-text">Replace text</h2>
        <CodeBlock language="red-command">{`:%s/old/new/g\n:%s/(old)-([0-9]+)/$1-$2/g\n:'<,'>s/old/new/gc`}</CodeBlock>
        <p>Red supports the current line, the whole buffer with <code>%</code>, numeric line ranges, and the last Visual selection. Add <code>g</code> for every match on a line, <code>i</code> for case-insensitive matching, or <code>c</code> to confirm each replacement.</p>
        <Callout title="Replacement syntax">Captures use Rust forms such as <code>$1</code> and <code>$name</code>. Use <code>\r</code> to split a line. Vim magic modes and expression replacements aren't supported.</Callout>
      </section>
    </>,
  },
  {
    ...docMetadata("windows"),
    render: () => <>
      <section>
        <h2 id="move-between-buffers">Move between buffers</h2>
        <div className="docs-key-grid">
          <div><kbd>Ctrl-j</kbd><span>Open the buffer picker</span></div>
          <div><kbd>Space Space</kbd><span>Switch to the previous buffer</span></div>
          <div><kbd>Space n / Space p</kbd><span>Move through the buffer list</span></div>
          <div><kbd>:bn / :bp</kbd><span>Select the next or previous buffer</span></div>
          <div><kbd>:bd</kbd><span>Delete the current buffer</span></div>
          <div><kbd>:ls</kbd><span>List open buffers</span></div>
        </div>
      </section>

      <section>
        <h2 id="browse-directories-in-a-buffer">Browse directories in a buffer</h2>
        <p>Run <InlineCode language="shell">red .</InlineCode> or open a directory with <InlineCode language="red-command">:e path/to/dir</InlineCode>. Move and search with normal editor keys, press <kbd>Enter</kbd> to open an entry, and press <kbd>-</kbd> to go to the parent directory. Use <kbd>R</kbd> to refresh the listing. Directory buffers are read-only and stay in the buffer list so you can return to them.</p>
      </section>

      <section>
        <h2 id="arrange-windows-and-panes">Arrange windows and panes</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Keys</th><th>Action</th></tr></thead>
          <tbody>
            <tr><td><kbd>Ctrl-w s</kbd></td><td>Split horizontally</td></tr>
            <tr><td><kbd>Ctrl-w v</kbd></td><td>Split vertically</td></tr>
            <tr><td><kbd>Ctrl-w h/j/k/l</kbd></td><td>Move between editor windows and docked panes</td></tr>
            <tr><td><kbd>Ctrl-w H/J/K/L</kbd></td><td>Move the focused window or pane to an outer edge</td></tr>
            <tr><td><kbd>Ctrl-w &gt;/&lt;</kbd></td><td>Resize horizontally</td></tr>
            <tr><td><kbd>Ctrl-w +/-</kbd></td><td>Resize vertically</td></tr>
            <tr><td><kbd>Ctrl-w =</kbd></td><td>Balance splits or restore a pane's original size</td></tr>
            <tr><td><kbd>Ctrl-w z</kbd></td><td>Zoom the focused editor window or pane</td></tr>
            <tr><td><kbd>Ctrl-w c</kbd></td><td>Close the focused window</td></tr>
          </tbody>
        </table></div>
        <p>You can also drag editor and pane dividers with the mouse. Press <kbd>Esc</kbd> during a drag to cancel it.</p>
      </section>

      <section>
        <h2 id="open-a-terminal">Open a terminal</h2>
        <Callout title="Available in Red v0.18.0 and later">Terminals need macOS 13 or later on a Mac. They aren't in Revide or the Nix package yet.</Callout>
        <p>Press <kbd>Ctrl-w t</kbd> to open your shell in a window, and again to jump between it and your file. With Helix keys, press <kbd>Ctrl-w T</kbd>. To run one command and keep its output, use <InlineCode language="red-command">:terminal cargo test</InlineCode>.</p>
        <div className="docs-key-grid">
          <div><kbd>Ctrl-w h/j/k/l</kbd><span>Move to another window</span></div>
          <div><kbd>Ctrl-w [</kbd><span>Freeze the output to search and copy it</span></div>
          <div><kbd>i</kbd><span>Return from frozen output to the program</span></div>
          <div><kbd>Ctrl-w Ctrl-w</kbd><span>Send Ctrl-w to the program</span></div>
        </div>
        <p><kbd>:q</kbd> hides a terminal and leaves its program running. <kbd>:bd!</kbd> ends the program. Programs in terminals end when you quit Red. To let an agent run commands in terminals or read yours, see <Link href="/docs/agent#watch-commands-in-terminals">Watch commands in terminals</Link>.</p>
      </section>

      <section>
        <h2 id="handle-a-file-changed-on-disk">Handle a file changed on disk</h2>
        <p>Red reloads a clean buffer when another program changes its file. If the buffer has unsaved edits, Red keeps your text and marks the conflict instead of overwriting either version.</p>
        <div className="docs-key-grid">
          <div><kbd>:diffdisk</kbd><span>Compare the buffer with the current disk version</span></div>
          <div><kbd>:e!</kbd><span>Discard local edits and reload from disk</span></div>
          <div><kbd>:w file</kbd><span>Save the buffer under another name</span></div>
          <div><kbd>:w!</kbd><span>Deliberately overwrite the changed disk file</span></div>
        </div>
        <p>Ordinary <kbd>:w</kbd> and <kbd>:wa</kbd> don't silently overwrite an external change.</p>
      </section>
    </>,
  },
  {
    ...docMetadata("markdown"),
    render: () => <>
      <section>
        <h2 id="how-markdown-looks">How Markdown looks</h2>
        <p>In Normal mode, Red shows a Markdown file the way it reads. Pipe tables draw as aligned grids, link destinations and brackets, emphasis markers, and code-span backticks take no space, and a line that holds only an image shows the picture. Move onto a line, or enter Insert or Visual mode, and that line shows its raw Markdown. None of this changes the file or adds undo entries.</p>
        <div className="docs-key-grid">
          <div><kbd>:markdown-tables</kbd><span>Toggle table grids in the current split</span></div>
          <div><kbd>:markdown-conceal</kbd><span>Toggle hidden markup in the current split</span></div>
        </div>
        <p>Set <code>markdown_tables = false</code> or <code>markdown_conceal = false</code> in your configuration to start with source. <a className="text-link" href="https://github.com/codersauce/red/blob/v0.13.0/docs/MARKDOWN.md" target="_blank" rel="noreferrer">See every Markdown setting and limit</a>. Hidden markup applies while wrapping is on, and paragraphs wrap on the words you can see, so <kbd>gj</kbd> and <kbd>gk</kbd> move over visible rows. Code fences, escapes, and link reference definitions are never hidden.</p>
      </section>

      <section>
        <h2 id="images">Images</h2>
        <CodeBlock language="text">{`![Token bucket refill over eight seconds](bucket.png)`}</CodeBlock>
        <p>An image on a line of its own appears in the buffer. Local paths are relative to the Markdown file, and <code>https</code> images are downloaded; either way an image can be up to 8 MB. Height follows the image's proportions, up to <code>markdown_image_max_height</code> rows (16 by default). On the image line, the Markdown appears in the picture's first row and nothing below it moves. Scrolling crops an image instead of squashing it.</p>
        <p>Kitty, Ghostty, WezTerm, Konsole, iTerm2, and VS Code's terminal show full-resolution images, as do Sixel terminals such as foot, mlterm, and Windows Terminal. Herdr and Zellij 0.45 or later pass them through to a capable terminal; tmux needs <code>set -g allow-passthrough on</code>. Other truecolor terminals get a smoothed picture drawn with block characters. Set <code>markdown_images</code> to <code>"kitty"</code>, <code>"iterm2"</code>, <code>"sixel"</code>, <code>"halfblocks"</code>, or <code>"off"</code> to choose.</p>
      </section>

      <section>
        <h2 id="links-and-tasks">Links and tasks</h2>
        <div className="docs-key-grid">
          <div><kbd>gx</kbd><span>Follow the link under the cursor</span></div>
          <div><kbd>Ctrl-o / Ctrl-i</kbd><span>Go back and forward</span></div>
          <div><kbd>Ctrl-w x</kbd><span>Open a local link in a split beside the document</span></div>
          <div><kbd>gT</kbd><span>Toggle the task on this line</span></div>
        </div>
        <p>Web links open in your browser and email links in your mail app. Local files open relative to the Markdown file, <code>#heading</code> and <code>guide.md#heading</code> jump to headings, and <code>src/main.rs:42:3</code> or <code>src/main.rs#L42</code> jump to a line. <kbd>Ctrl-w x</kbd> reuses the same split for later links from that document, and focus stays in the document unless you set <code>markdown_link_split_focus = "target"</code>.</p>
        <p>Tables, images, diagrams, frontmatter, math, links, and tasks apply to Markdown documents up to 2 MiB.</p>
      </section>

      <section>
        <h2 id="alerts-html-and-highlights">Alerts, HTML, and highlights</h2>
        <Callout title="Available in Red v0.13.0 and later">Alerts, inline HTML, highlights, diagrams, frontmatter, math, the outline, and <kbd>:ycb</kbd> require Red v0.13.0 or later.</Callout>
        <CodeBlock language="text">{`> [!NOTE]\n> The buffer underneath is still the source.\n\nSome <b>bold</b>, <kbd>Ctrl</kbd>, and ==highlighted== text.`}</CodeBlock>
        <p>A quote that opens with <code>[!NOTE]</code>, <code>[!TIP]</code>, <code>[!IMPORTANT]</code>, <code>[!WARNING]</code>, or <code>[!CAUTION]</code> shows a colored label instead of the marker. Balanced inline tags such as <code>&lt;b&gt;</code>, <code>&lt;i&gt;</code>, <code>&lt;mark&gt;</code>, <code>&lt;code&gt;</code>, <code>&lt;kbd&gt;</code>, <code>&lt;sub&gt;</code>, and <code>&lt;sup&gt;</code> hide their tags and style the text. <code>==highlight==</code> paints the text like <code>&lt;mark&gt;</code>; it&apos;s a Red extension to CommonMark that you can turn off with <code>markdown_extended_marks = false</code> or <kbd>:markdown-extended-marks</kbd>.</p>
        <p>These follow <code>markdown_conceal</code>. Move onto the line, or enter Insert, Visual, or search there, and the raw markup comes back. Raw HTML blocks and <code>html</code> fences are highlighted with the bundled HTML grammar, and a line that holds only an <code>&lt;img&gt;</code> tag draws as an image, with <code>width</code> and <code>height</code> in CSS pixels or a percentage of the window.</p>
      </section>

      <section>
        <h2 id="diagrams-frontmatter-and-math">Diagrams, frontmatter, and math</h2>
        <p>Some constructs draw as one block in Normal mode. Move the cursor into the block, or leave Normal mode there, and its source lines return. <kbd>j</kbd> and <kbd>k</kbd> step over the whole block.</p>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Source</th><th>What you see</th><th>Setting and command</th></tr></thead>
          <tbody>
            <tr><td>A <code>mermaid</code> fence</td><td>A text diagram, for the kinds listed below</td><td><code>markdown_mermaid = true</code>, <kbd>:markdown-mermaid</kbd></td></tr>
            <tr><td>Leading <code>---</code> YAML</td><td>A key and value table, when the block is flat pairs</td><td><code>markdown_frontmatter = true</code>, <kbd>:markdown-frontmatter</kbd></td></tr>
            <tr><td><code>$...$</code> and <code>$$...$$</code></td><td>Unicode math, so <code>$E = mc^2$</code> shows <code>E = mc²</code></td><td><code>markdown_math = false</code>, <kbd>:markdown-math</kbd></td></tr>
          </tbody>
        </table></div>
        <p>From v0.18.0, Red draws 15 kinds of Mermaid diagrams, also in the agent&apos;s conversation: flowcharts, sequence, class, state, entity relationship, block, C4 and architecture diagrams, Gantt charts, Git graphs, mind maps, timelines, user journeys, pie charts and XY charts. Other kinds stay as source. If a diagram doesn&apos;t fit the window, Red lists its contents as text.</p>
        <p>Math is off by default because dollar signs are common in prose and shell snippets. A price such as <code>$5</code> or an unknown command stays as source. A Mermaid fence that can&apos;t be parsed stays on screen with one muted error line.</p>
      </section>

      <section>
        <h2 id="jump-through-headings">Jump through headings</h2>
        <p>In a Markdown buffer, press <kbd>Space o</kbd> or run <kbd>:MarkdownOutline</kbd> to list its headings. Type to filter, and the preview shows the heading in place, including unsaved edits. <kbd>Enter</kbd> jumps there and <kbd>Ctrl-o</kbd> comes back. With <Link href="/docs/editor/explore">code explore</Link> open, a Markdown file shows the same outline in the sidebar.</p>
      </section>

      <section>
        <h2 id="copy-a-code-block">Copy a code block</h2>
        <p>Run <kbd>:ycb</kbd>, short for <kbd>:yank-code-block</kbd>, with the cursor anywhere in a fenced block. Red copies the lines between the fences, without the fences or language tag, to the default register and, with clipboard sync on yank, the system clipboard. Bind it in a keymap as <code>yank-code-block</code>.</p>
      </section>
    </>,
  },
  {
    ...docMetadata("explore"),
    render: () => <>
      <section>
        <h2 id="turn-it-on">Turn it on</h2>
        <p>Code explore is a reading mode. Press <kbd>Space e e</kbd>, <kbd>Space E</kbd>, or run <code>:explore</code> to open a sidebar that follows the cursor: the function you are in, the name under the cursor, its definition, and its matches. It never sends your code to a model, and <kbd>gd</kbd> still asks the language server.</p>
        <Callout title="Moved in v0.11.0">The error list moved from <kbd>Space e</kbd> to <kbd>Space D</kbd>, because <kbd>Space e</kbd> is now the explore group.</Callout>
      </section>

      <section>
        <h2 id="keys">Keys</h2>
        <div className="docs-key-grid">
          <div><kbd>Space e f</kbd><span>Follow the name under the cursor through this function</span></div>
          <div><kbd>Space e s</kbd><span>Dim the function except calls into the project and the system</span></div>
          <div><kbd>Space e d</kbd><span>Jump to the definition in the index</span></div>
          <div><kbd>Space e t</kbd><span>Jump to the explicit type</span></div>
          <div><kbd>Space e j / k</kbd><span>Next or previous match</span></div>
          <div><kbd>Space e b / n</kbd><span>Walk the review trail back or forward</span></div>
          <div><kbd>Space e R</kbd><span>Index the repository's source files</span></div>
          <div><kbd>Space e p</kbd><span>Index only this branch's changed files</span></div>
          <div><kbd>Space e ?</kbd><span>Show every explore key</span></div>
        </div>
        <p>While explore is on, double-clicking a name follows it, and clicking a reference or definition jumps there. Jumps are recorded on the trail. In a Markdown file, the sidebar shows the document&apos;s headings instead of the code index.</p>
        <p>With <Link href="/docs/editor/helix">Helix editing</Link>, the explore keys move from <kbd>Space e</kbd> to <kbd>Space o</kbd>, so <kbd>Space o e</kbd> opens the sidebar. <kbd>Space e</kbd> opens the file tree, as in Helix.</p>
      </section>

      <section>
        <h2 id="what-the-index-knows">What the index knows</h2>
        <p>Explore reads the current buffer when it opens. <kbd>Space e R</kbd> walks the repository, respecting <code>.gitignore</code>, and parses up to 400 source files with Red's Tree-sitter grammars in the background. The index maps names to files and lines: matches are shared spellings, not type-checked references, and types are only the ones written in the source.</p>
      </section>
    </>,
  },
  {
    ...docMetadata("languages"),
    render: () => <>
      <p>Looking for syntax colors? Check <Link href="/docs/languages/supported">supported languages</Link> for built-in highlighting and available packs. If your language is missing, <Link href="/docs/languages/add">add a language</Link> with the Elm walkthrough.</p>
      <section>
        <h2 id="use-a-language-server">Use a language server</h2>
        <p>Red starts a configured server when you open a matching file. Install the <Link href="/docs/languages/supported#built-in-highlighting">server for your language</Link> on <code>PATH</code>. Red includes its own server for <code>.hk</code> and <code>.husk</code> files.</p>
        <div className="docs-key-grid">
          <div><kbd>K</kbd><span>Preview documentation, then press K again to focus it</span></div>
          <div><kbd>gd</kbd><span>Go to definition</span></div>
          <div><kbd>Ctrl-Space</kbd><span>Request completion</span></div>
          <div><kbd>Ctrl-k</kbd><span>Show signature help</span></div>
          <div><kbd>Ctrl-t</kbd><span>Find document symbols</span></div>
          <div><kbd>Space w</kbd><span>Find workspace symbols</span></div>
          <div><kbd>Space k</kbd><span>Find references</span></div>
          <div><kbd>Space .</kbd><span>Show code actions</span></div>
          <div><kbd>Space r</kbd><span>Rename a symbol</span></div>
          <div><kbd>Space f</kbd><span>Format the current document</span></div>
        </div>
        <p>Inside a focused hover, use <kbd>j</kbd> or <kbd>k</kbd> to select a type and <kbd>Enter</kbd> to jump to its definition. Press <kbd>Ctrl-o</kbd> to return. If there are no links, Red requests type definitions when the server supports them. Scroll with <kbd>Ctrl-d</kbd> and <kbd>Ctrl-u</kbd> or close with <kbd>Esc</kbd>.</p>
        <p>If rustup reports that your project’s toolchain lacks rust-analyzer, select the issue in <kbd>:messages</kbd>. Press <kbd>i</kbd> to review the command and <kbd>Y</kbd> to install the component. Red retries failed servers after installation. To copy the command instead, press <kbd>y</kbd> on the issue.</p>
      </section>

      <section>
        <h2 id="completion-and-formatting">Completion and formatting</h2>
        <p>Completion combines words from open buffers with candidates from the active language server. Use the arrow keys or <kbd>Ctrl-n</kbd>/<kbd>Ctrl-p</kbd> to choose an item, <kbd>Tab</kbd> or <kbd>Enter</kbd> to accept it, and <kbd>Ctrl-e</kbd> to close the menu.</p>
        <p>Red formats supported documents when saving and reindents pasted code by default. Disable either behavior without disabling explicit formatting:</p>
        <CodeBlock language="toml">{`[formatting]\non_save = false\non_paste = false`}</CodeBlock>
        <p>If formatting fails during a save and the buffer has not changed, Red saves the unformatted text and displays a warning. Formatting manually with <kbd>Space f</kbd> does not save the file.</p>
        <p>When format-on-save is pending, <kbd>:wq</kbd> waits for the save before exiting. Red stays open if the save fails or the buffer changes during formatting.</p>
      </section>

      <section>
        <h2 id="add-or-override-a-server">Add or override a server</h2>
        <CodeBlock language="toml">{`[lsp.servers.go]\ncommand = "gopls"\nlanguage_id = "go"\nfile_extensions = ["go"]\nroot_markers = ["go.mod", ".git"]`}</CodeBlock>
        <p>Restart Red after changing a server definition, or run <kbd>:languages reload</kbd> after changing a unified language definition.</p>
        <p>Starting with <strong>v0.9.0</strong>, multiple configured servers with overlapping file extensions or filenames attach to the same buffer automatically, combining diagnostics and code actions while routing completion, hover, and navigation by server capability. <Link className="text-link" href="/docs/languages/typescript-eslint">Configure TypeScript and ESLint together</Link></p>
      </section>

      <section>
        <h2 id="python">Python and filetype detection</h2>
        <p>Red and Revide use filenames, paths and file contents to identify filetypes. Python scripts and type stubs have built-in highlighting and indentation from v0.15.0. Install Pyright and put <code>pyright-langserver</code> on your PATH for completion and diagnostics. Run <kbd>:languages reload</kbd> to pick it up. Black formatting is opt-in.</p>
      </section>

      <section>
        <h2 id="rust">Rust in large projects</h2>
        <p>After loading a project, rust-analyzer prepares its data so that the first hover and completion come quickly. In a large project this takes several gigabytes of memory. To save them and wait for the first answer instead, switch the preparation off in <code>config.toml</code>:</p>
        <CodeBlock language="toml">{`[lsp.servers.rust]\ncommand = "rust-analyzer"\nargs = ["-v"]\nlanguage_id = "rust"\nfile_extensions = ["rs"]\nroot_markers = ["Cargo.toml", ".git"]\n\n[lsp.servers.rust.initialization_options.cachePriming]\nenable = false`}</CodeBlock>
        <p>If a language server gets stuck, run <kbd>:LspRestart</kbd>, available from Red v0.18.0. It restarts every server of the current file and leaves your buffers unchanged.</p>
      </section>

      <section>
        <h2 id="blood">Blood</h2>
        <p>In Red and Revide v0.17.0 or later, open any <code>.blood</code> file, including <code>package.blood</code> and <code>workspace.blood</code>, for highlighting, <code>{"//"}</code> comments, four-space indentation and syntax-aware selections. No setup is required. The language ID is <code>blood</code>.</p>
        <p>For hover, go-to-definition and diagnostics, install the <a className="text-link" href="https://blood-lang.org/">Blood toolchain</a>. Red starts <code>blood lsp</code> when <code>blood</code> is on <code>PATH</code>. Otherwise, highlighting still works and Red reports no error.</p>
        <p>Blood is pre-alpha. The Red project provides the built-in support. If you install <code>blood-language</code> for a newer grammar, the pack replaces the built-in grammar, queries and server settings. Run <InlineCode language="shell">red plugin remove blood-language</InlineCode> to restore the defaults.</p>
      </section>

      <section>
        <h2 id="install-a-language-pack">Install a language pack</h2>
        <p>Open <strong>Language packs</strong> from the command palette to check compatibility and choose a pack. To install from the terminal, use the <Link href="/docs/languages/supported#published-packs">package ID</Link>. Here’s how to install Go.</p>
        <CodeBlock language="shell">{`red plugin catalog\nred plugin install --catalog go-language`}</CodeBlock>
        <p>Native grammars run inside Red. If you trust the installed code, choose <strong>Approve native grammar</strong> in the picker or run the following command with the language ID, <code>go</code>. Approval covers the exact file and digest. Review a changed binary before approving it again.</p>
        <CodeBlock language="shell">red language trust go</CodeBlock>
        <p>Run <kbd>:languages reload</kbd> in Red, open a Go file and check <kbd>:syntax</kbd>. Install <code>gopls</code> separately for completion and navigation. To revoke approval, run <InlineCode language="shell">red language untrust go</InlineCode>.</p>
        <p>Can’t find your language? Follow the <Link href="/docs/languages/add#get-the-example">Elm walkthrough</Link> or use the <a href="https://github.com/codersauce/red-language-packs/blob/main/.agents/skills/add-red-language/SKILL.md"><code>$add-red-language</code> skill</a> in Codex to build and test a pack in the language pack repository.</p>
      </section>
    </>,
  },
  { ...docMetadata("supported-languages"), render: () => <SupportedLanguages /> },
  { ...docMetadata("add-language"), render: () => <AddLanguage /> },
  {
    ...docMetadata("typescript-eslint"),
    render: () => <>
      <section>
        <h2 id="goal-and-required-red-version">Goal and required Red version</h2>
        <Callout title="Available in Red v0.9.0 and later">Use <strong>Red v0.9.0 or later</strong> to attach multiple language servers to a single document. In Red v0.8.2 and earlier, only one matching server attaches to each file.</Callout>
        <p>This guide configures <code>typescript-language-server</code> and <code>vscode-eslint-language-server</code> to work together in the same <code>.ts</code>, <code>.tsx</code>, <code>.js</code>, or <code>.jsx</code> buffer while keeping Prettier as the external formatter. TypeScript serves completion, hover, signature help, symbols, and go-to-definition; ESLint publishes lint diagnostics and rule code actions alongside TypeScript's own diagnostics and quick fixes.</p>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Layer</th><th>Where it lives</th><th>Responsibility</th></tr></thead>
          <tbody>
            <tr><td>Embedded in Red</td><td>Red binary</td><td>Tree-sitter syntax support for JS, JSX, TS, and TSX, plus a default <code>typescript</code> server definition</td></tr>
            <tr><td>Server executables</td><td>Your <code>PATH</code></td><td><code>typescript-language-server</code> and <code>vscode-eslint-language-server</code> installed separately from Red</td></tr>
            <tr><td>Red user configuration</td><td><code>~/.config/red/config.toml</code> or <code>$XDG_CONFIG_HOME/red/config.toml</code></td><td>ESLint server registration, ESLint <code>workspace/configuration</code> settings, and optional external formatter definitions</td></tr>
            <tr><td>Project workspace</td><td>Project directory</td><td><code>package.json</code>, local <code>node_modules</code> (<code>eslint</code>, <code>typescript</code>, <code>prettier</code>), <code>tsconfig.json</code>, <code>eslint.config.js</code>, and <code>prettier.config.js</code></td></tr>
          </tbody>
        </table></div>
        <p>Red does not automatically discover or register ESLint from a project's <code>eslint.config.js</code> or <code>package.json</code>. Once matching servers are configured in <code>config.toml</code>, Red attaches all of them automatically without an extra multi-LSP flag. Each server's <code>root_markers</code> only select the workspace root directory passed to that server; they do not install or register a server.</p>
      </section>

      <section>
        <h2 id="install-the-required-tools">Install the required tools</h2>
        <p>Keep language-server binaries on <code>PATH</code> separate from the packages installed inside your project's <code>node_modules</code>.</p>
        <h3>1. Install the language-server executables on PATH</h3>
        <p>Install <code>typescript-language-server</code>, <code>typescript</code>, and <code>vscode-langservers-extracted</code> (which provides <code>vscode-eslint-language-server</code>):</p>
        <CodeBlock language="shell">{`npm install -g typescript-language-server@6.0.1 typescript@6.0.3 vscode-langservers-extracted@4.8.0\nwhich typescript-language-server\nwhich vscode-eslint-language-server\ntypescript-language-server --version`}</CodeBlock>
        <p>Installing <code>typescript</code> alone provides <code>tsc</code> and <code>tsserver</code>, not the <code>typescript-language-server</code> executable that Red launches.</p>
        <h3>2. Install project dependencies</h3>
        <p><code>vscode-eslint-language-server</code> loads ESLint from the project's local <code>node_modules</code>, and <code>typescript-language-server</code> uses the workspace TypeScript compiler when present. Inside your project directory, install the compiler, linter, and formatter:</p>
        <CodeBlock language="shell">npm install --save-dev eslint@10.4.1 @eslint/js@10.0.1 typescript-eslint@8.60.1 typescript@6.0.3 prettier@3.8.3</CodeBlock>
        <Callout title="Tested compatibility baseline">The steps in this guide were verified against the v0.9.0 implementation (<code>bf2c2039d</code>) on Node.js <code>v24.22.0</code> with <code>vscode-langservers-extracted</code> <code>4.8.0</code>, <code>typescript-language-server</code> <code>6.0.1</code>, TypeScript <code>6.0.3</code>, ESLint <code>10.4.1</code>, <code>@eslint/js</code> <code>10.0.1</code>, <code>typescript-eslint</code> <code>8.60.1</code>, and Prettier <code>3.8.3</code>. Other recent versions that use stdio LSP and ESLint flat configs follow the same setup, though diagnostic text and rule actions can vary across ESLint and plugin releases.</Callout>
      </section>

      <section>
        <h2 id="create-a-small-typescript-eslint-project">Create a small TypeScript + ESLint project</h2>
        <p>If you want a self-contained project to verify the setup before opening a larger repository, create a directory with the following files and install the devDependencies above.</p>
        <CodeBlock language="json" title="package.json">{`{\n  "name": "red-ts-eslint-demo",\n  "private": true,\n  "type": "module",\n  "devDependencies": {\n    "@eslint/js": "10.0.1",\n    "eslint": "10.4.1",\n    "prettier": "3.8.3",\n    "typescript": "6.0.3",\n    "typescript-eslint": "8.60.1"\n  }\n}`}</CodeBlock>
        <CodeBlock language="json" title="tsconfig.json">{`{\n  "compilerOptions": {\n    "target": "ES2022",\n    "module": "NodeNext",\n    "moduleResolution": "NodeNext",\n    "strict": true,\n    "noUnusedLocals": true\n  },\n  "include": ["src"]\n}`}</CodeBlock>
        <CodeBlock language="javascript" title="eslint.config.js">{`import js from '@eslint/js';\nimport { defineConfig } from 'eslint/config';\nimport ts from 'typescript-eslint';\n\nexport default defineConfig(\n  js.configs.recommended,\n  ts.configs.recommended,\n);`}</CodeBlock>
        <CodeBlock language="javascript" title="prettier.config.js">{`export default {\n  singleQuote: true,\n  semi: true,\n};`}</CodeBlock>
        <CodeBlock language="typescript" title="src/index.ts">{`export const test = 'variable test';\nconst unusedTest = 'unused variable test';`}</CodeBlock>
        <p>Confirm that ESLint reports <code>@typescript-eslint/no-unused-vars</code> on <code>src/index.ts</code> from the terminal:</p>
        <CodeBlock language="shell">npx eslint src/index.ts</CodeBlock>
      </section>

      <section>
        <h2 id="configure-red">Configure Red</h2>
        <p>Red reads its user configuration from <code>$XDG_CONFIG_HOME/red/config.toml</code> when <code>XDG_CONFIG_HOME</code> is set and non-empty, or <code>~/.config/red/config.toml</code> otherwise. Because Red already embeds a default <code>typescript</code> server definition for <code>.ts</code>, <code>.tsx</code>, <code>.js</code>, <code>.mjs</code>, <code>.cjs</code>, and <code>.jsx</code>, the primary setup keeps that built-in TypeScript server and adds ESLint plus Prettier:</p>
        <CodeBlock language="toml">{`[formatting]\nprovider = "auto"\n\n[languages.typescript.formatter]\nname = "Prettier"\ncommand = "prettier"\nargs = ["--stdin-filepath", "{file}"]\nroot_markers = ["prettier.config.js", "package.json", ".git"]\n\n[lsp.servers.eslint]\ncommand = "vscode-eslint-language-server"\nargs = ["--stdio"]\ndocuments = [\n  { language_id = "javascript", file_extensions = ["js", "mjs", "cjs"] },\n  { language_id = "javascriptreact", file_extensions = ["jsx"] },\n  { language_id = "typescript", file_extensions = ["ts"] },\n  { language_id = "typescriptreact", file_extensions = ["tsx"] },\n]\nroot_markers = ["eslint.config.js", "package.json", ".git"]\n\n[lsp.servers.eslint.settings.""]\nvalidate = "on"\nrun = "onType"\npackageManager = "npm"\nworkingDirectory = { mode = "auto" }\nnodePath = ""\nuseESLintClass = false\nquiet = false\noptions = {}\nexperimental = {}\nformat = false\nonIgnoredFiles = "off"\nrulesCustomizations = []\ncodeActionOnSave = { mode = "all" }\nproblems = { shortenToSingleLine = false }\n\n[lsp.servers.eslint.settings."".codeAction]\ndisableRuleComment = { enable = true, location = "separateLine", commentStyle = "line" }\nshowDocumentation = { enable = true }`}</CodeBlock>
        <p>The <InlineCode language="toml">[lsp.servers.eslint.settings.&quot;&quot;]</InlineCode> and <InlineCode language="toml">[lsp.servers.eslint.settings.&quot;&quot;.codeAction]</InlineCode> tables are required by <code>vscode-eslint-language-server</code>. After initialization, the server sends a <code>workspace/configuration</code> request with <InlineCode language="toml">section = &quot;&quot;</InlineCode>; Red returns the contents of <InlineCode language="toml">settings.&quot;&quot;</InlineCode>. Without that table, Red replies with <InlineCode language="json">null</InlineCode> and the ESLint server does not validate buffers or offer rule-disable code actions.</p>
        <h3>Merge into an existing config.toml safely</h3>
        <ul>
          <li><strong>Avoid duplicate TOML table headers.</strong> If your <code>config.toml</code> already has <InlineCode language="toml">[formatting]</InlineCode>, <InlineCode language="toml">[languages.typescript.formatter]</InlineCode>, or <InlineCode language="toml">[lsp.servers.eslint]</InlineCode>, merge the keys into the existing table instead of adding a second header with the same name.</li>
          <li><strong>Keep the built-in TypeScript server unless you need to customize it.</strong> Omit <InlineCode language="toml">[lsp.servers.typescript]</InlineCode> so Red uses its embedded definition. Writing a partial <InlineCode language="toml">[lsp.servers.typescript]</InlineCode> table replaces the built-in entry as a unit and drops any omitted fields or extensions.</li>
        </ul>
        <h3>Advanced: override the built-in TypeScript server</h3>
        <p>If you need to customize <code>typescript-language-server</code> arguments, environment variables, or root markers, include the complete definition so you preserve Red&apos;s default selectors (including <code>.mjs</code> and <code>.cjs</code>) and root markers:</p>
        <CodeBlock language="toml">{`[lsp.servers.typescript]\ncommand = "typescript-language-server"\nargs = ["--stdio"]\ndocuments = [\n  { language_id = "javascript", file_extensions = ["js", "mjs", "cjs"] },\n  { language_id = "javascriptreact", file_extensions = ["jsx"] },\n  { language_id = "typescript", file_extensions = ["ts"] },\n  { language_id = "typescriptreact", file_extensions = ["tsx"] },\n]\nroot_markers = ["package.json", "tsconfig.json", "jsconfig.json", ".git"]`}</CodeBlock>
        <p>Validate your configuration from the terminal:</p>
        <CodeBlock language="shell">red --check-config</CodeBlock>
        <p>Restart Red after changing server definitions or installing server executables. For changes limited to unified language definitions, such as external formatters, you can reload those definitions inside Red:</p>
        <CodeBlock language="red-command">:languages reload</CodeBlock>
      </section>

      <section>
        <h2 id="use-the-right-language-ids-and-selectors">Use the right language IDs and selectors</h2>
        <p>Red uses two distinct sets of identifiers for JavaScript and TypeScript files: LSP <code>language_id</code> values sent to language servers in <code>textDocument/didOpen</code>, and Red&apos;s own <InlineCode language="toml">[languages.ID]</InlineCode> table names used for syntax and external formatters.</p>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Extension</th><th>LSP <code>documents</code> <code>language_id</code></th><th>Red <InlineCode language="toml">[languages.ID]</InlineCode> key</th></tr></thead>
          <tbody>
            <tr><td><code>.js</code>, <code>.mjs</code>, <code>.cjs</code></td><td><code>javascript</code></td><td><code>javascript</code></td></tr>
            <tr><td><code>.jsx</code></td><td><code>javascriptreact</code></td><td><code>jsx</code></td></tr>
            <tr><td><code>.ts</code></td><td><code>typescript</code></td><td><code>typescript</code></td></tr>
            <tr><td><code>.tsx</code></td><td><code>typescriptreact</code></td><td><code>tsx</code></td></tr>
          </tbody>
        </table></div>
        <p>Keep separate entries in <code>documents</code> for each extension rather than mapping <InlineCode language="toml">language_id = &quot;typescriptreact&quot;</InlineCode> to <InlineCode language="toml">[&quot;js&quot;, &quot;jsx&quot;, &quot;ts&quot;, &quot;tsx&quot;]</InlineCode>. Each attached server receives the <code>language_id</code> from the matching selector entry when a file opens.</p>
        <p>If you also format <code>.tsx</code>, <code>.js</code>, and <code>.jsx</code> files with Prettier, add matching formatter tables under Red&apos;s language keys (<InlineCode language="toml">[languages.tsx.formatter]</InlineCode>, <InlineCode language="toml">[languages.javascript.formatter]</InlineCode>, and <InlineCode language="toml">[languages.jsx.formatter]</InlineCode>) using the same Prettier command and arguments.</p>
      </section>

      <section>
        <h2 id="how-red-routes-requests-across-attached-servers">How Red routes requests across attached servers</h2>
        <ul>
          <li><strong>Attachment and lifecycle:</strong> Every configured server whose <code>documents</code> selector matches the file attaches to the buffer. Each attached server receives open, change, save, and close notifications with its own <code>language_id</code>, workspace root, and document version counter.</li>
          <li><strong>Diagnostics:</strong> Push and pull diagnostics remain scoped to the server that produced them and are combined for display. An empty diagnostic report, server reload, or crash clears only that server&apos;s diagnostics.</li>
          <li><strong>Code actions:</strong> Pressing <kbd>Space .</kbd> or <kbd>Space c a</kbd> queries every attached server that advertises <code>codeActionProvider</code>, sending each server only the diagnostics it owns. Red merges the returned actions into one picker and routes the selected edit or command back to its originating server.</li>
          <li><strong>Single-result requests:</strong> Completion, hover, go-to-definition, references, document and workspace symbols, signature help, inlay hints, and rename go to the first ready attached server that advertises the required capability. When multiple attached servers advertise the same capability, Red uses the server configuration name (<InlineCode language="toml">[lsp.servers.NAME]</InlineCode>) in alphabetical order as the tie-breaker. Because <code>eslint</code> does not advertise hover, completion, definition, or symbol providers, those requests go to <code>typescript</code> even though <code>eslint</code> sorts first alphabetically.</li>
        </ul>
      </section>

      <section>
        <h2 id="verify-typescript-and-eslint-in-the-same-buffer">Verify TypeScript and ESLint in the same buffer</h2>
        <ol className="docs-steps">
          <li><span>1</span><div><strong>Open the file.</strong><p>From the project directory, run <InlineCode language="shell">red -r . src/index.ts</InlineCode>.</p></div></li>
          <li><span>2</span><div><strong>Check TypeScript hover.</strong><p>Move to <code>test</code> on line 1 (<kbd>w</kbd> <kbd>w</kbd>) and press <kbd>K</kbd>. Red displays the hover popup from <code>typescript-language-server</code> (<InlineCode language="typescript">const test: &quot;variable test&quot;</InlineCode>). Press <kbd>Esc</kbd> to close the popup.</p></div></li>
          <li><span>3</span><div><strong>Check TypeScript completion.</strong><p>Press <kbd>G</kbd> then <kbd>o</kbd> to open a new line, and type <InlineCode language="typescript">test.</InlineCode> (or press <kbd>Ctrl-Space</kbd>). String members from <code>typescript-language-server</code> such as <code>slice</code>, <code>trim</code>, and <code>length</code> appear in the completion menu. Press <kbd>Esc</kbd> and <kbd>u</kbd> to undo the test line.</p></div></li>
          <li><span>4</span><div><strong>Check combined diagnostics.</strong><p>Move to <code>unusedTest</code> on line 2 (<kbd>gg</kbd> <kbd>j</kbd> <kbd>w</kbd>) and press <kbd>D</kbd> (or press <kbd>Space d</kbd> to open the workspace diagnostics picker). Both diagnostics appear for <code>unusedTest</code>: ESLint&apos;s <code>&apos;unusedTest&apos; is assigned a value but never used.</code> (<code>@typescript-eslint/no-unused-vars</code>) and TypeScript&apos;s <code>&apos;unusedTest&apos; is declared but its value is never read.</code> (<code>6133</code>).</p></div></li>
        </ol>
      </section>

      <section>
        <h2 id="apply-an-eslint-code-action">Apply an ESLint code action</h2>
        <p>With the cursor on <code>unusedTest</code> on line 2, press <kbd>Space .</kbd> or <kbd>Space c a</kbd>. The code-action picker lists actions from both attached servers, including ESLint&apos;s rule actions and TypeScript&apos;s quick fixes.</p>
        <p>Choose <strong>Disable @typescript-eslint/no-unused-vars for this line</strong> and press <kbd>Enter</kbd>. Red applies the workspace edit from <code>vscode-eslint-language-server</code>:</p>
        <CodeBlock language="typescript">{`export const test = 'variable test';\n// eslint-disable-next-line @typescript-eslint/no-unused-vars\nconst unusedTest = 'unused variable test';`}</CodeBlock>
        <p>ESLint&apos;s <code>@typescript-eslint/no-unused-vars</code> error clears immediately, while TypeScript&apos;s own unused-variable diagnostic on <code>unusedTest</code> remains until the variable is read or removed.</p>
      </section>

      <section>
        <h2 id="keep-prettier-formatting">Keep Prettier formatting</h2>
        <p>External formatters remain independent of language-server attachments. With <InlineCode language="toml">formatting.provider = &quot;auto&quot;</InlineCode> (the default) and <InlineCode language="toml">[languages.typescript.formatter]</InlineCode> configured for Prettier, pressing <kbd>Space f</kbd> runs Prettier instead of formatting through either language server. Saving with <kbd>:w</kbd> also formats when <InlineCode language="toml">formatting.on_save = true</InlineCode>; preserve the user&apos;s existing preference.</p>
        <p>Red looks for <code>prettier</code> in the project&apos;s <code>node_modules/.bin</code> before searching <code>PATH</code>, and passes the current buffer over stdin with <InlineCode language="shell">--stdin-filepath &#123;file&#125;</InlineCode>. Setting <InlineCode language="toml">format = false</InlineCode> under <InlineCode language="toml">[lsp.servers.eslint.settings.&quot;&quot;]</InlineCode> also prevents ESLint from advertising LSP formatting if Red ever falls back to LSP formatting.</p>
        <p>To verify, change single quotes to double quotes on line 1 (<InlineCode language="typescript">export const test = &quot;variable test&quot;;</InlineCode>) and press <kbd>Space f</kbd>. Red rewrites the line to single quotes and reports <code>formatted with Prettier</code>.</p>
      </section>

      <section>
        <h2 id="troubleshoot-common-setup-failures">Troubleshoot common setup failures</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Symptom</th><th>Cause and fix</th></tr></thead>
          <tbody>
            <tr><td>TypeScript works, but ESLint diagnostics never appear</td><td>Confirm <InlineCode language="shell">which vscode-eslint-language-server</InlineCode> succeeds on <code>PATH</code> (note that <code>~</code> is not expanded in <code>command</code>). When ESLint cannot start, Red isolates the failure so TypeScript completion, hover, and diagnostics keep working; check <kbd>Space m</kbd> (<kbd>:messages</kbd>) and <code>red.log</code> in your Red configuration directory. After installing a previously missing executable, restart Red so the cached startup failure is cleared.</td></tr>
            <tr><td><InlineCode language="shell">red --check-config</InlineCode> reports an error or LSP is disabled</td><td>Duplicate TOML headers such as two <InlineCode language="toml">[lsp.servers.eslint]</InlineCode> tables make the file malformed (<code>CFG002</code>) and start Red in its fail-closed fallback profile with LSP disabled. An invalid field inside one server table reports <code>CFG102</code> and disables only that server. Fix the reported line and re-run <InlineCode language="shell">red --check-config</InlineCode>.</td></tr>
            <tr><td><code>.tsx</code> or <code>.jsx</code> files miss diagnostics, or <code>.ts</code> files parse as JSX</td><td>Check the <code>documents</code> array on both servers. Map <code>.ts</code> to <code>typescript</code>, <code>.tsx</code> to <code>typescriptreact</code>, <code>.js</code>/<code>.mjs</code>/<code>.cjs</code> to <code>javascript</code>, and <code>.jsx</code> to <code>javascriptreact</code>.</td></tr>
            <tr><td>ESLint server starts, but reports no diagnostics or code actions</td><td>Run <InlineCode language="shell">npx eslint src/index.ts</InlineCode> in the project root to verify local <code>node_modules/eslint</code> and <code>eslint.config.js</code> outside Red. Then confirm <InlineCode language="toml">[lsp.servers.eslint.settings.&quot;&quot;]</InlineCode> and <InlineCode language="toml">[lsp.servers.eslint.settings.&quot;&quot;.codeAction]</InlineCode> are present in <code>config.toml</code> so <code>workspace/configuration</code> does not return <InlineCode language="json">null</InlineCode>.</td></tr>
            <tr><td>TypeScript completion and hover stop working after editing <code>config.toml</code></td><td>A <InlineCode language="toml">[lsp.servers.typescript]</InlineCode> table in <code>config.toml</code> replaces Red&apos;s embedded <code>typescript</code> server entry in full, and a <InlineCode language="toml">[languages.typescript.lsp]</InlineCode> block without <InlineCode language="toml">server = &quot;eslint&quot;</InlineCode> also writes to the <code>typescript</code> server key. Remove your custom <InlineCode language="toml">[lsp.servers.typescript]</InlineCode> block to restore Red&apos;s built-in default, or use the complete override shown in the advanced section above.</td></tr>
          </tbody>
        </table></div>
      </section>

      <section>
        <h2 id="use-the-same-pattern-for-other-language-servers">Use the same pattern for other language servers</h2>
        <p>You can attach any combination of language servers to the same file type by giving each server its own <InlineCode language="toml">[lsp.servers.NAME]</InlineCode> table with overlapping <code>file_extensions</code> or <code>filenames</code> selectors:</p>
        <ul>
          <li>Diagnostics from all attached servers merge automatically while keeping per-server ownership.</li>
          <li>Code actions aggregate across every attached server that advertises <code>codeActionProvider</code>.</li>
          <li>Single-result requests go to the first ready attached server that advertises the capability, using the server key name (<code>NAME</code>) in alphabetical order as a tie-breaker when more than one server supports the same request. Red does not guess a universally &ldquo;best&rdquo; server beyond capability checks and configuration-name order, so name server keys intentionally or disable overlapping capabilities in a secondary server&apos;s settings when two servers advertise the same single-result feature.</li>
        </ul>
        <p><Link className="text-link" href="/docs/languages">Return to Language tools</Link></p>
      </section>
    </>,
  },
  {
    ...docMetadata("git"),
    render: () => <>
      <section>
        <h2 id="open-the-git-workspace">Open the Git workspace</h2>
        <p>Press <kbd>Space G</kbd>. The file list groups staged, unstaged, untracked, and conflicted paths. The detail pane follows the selected file and shows its diff.</p>
        <p>Use <kbd>Tab</kbd> or <kbd>Ctrl-w w</kbd> to switch panes. Press <kbd>?</kbd> or <kbd>F1</kbd> for the actions available in the focused pane.</p>
      </section>

      <section>
        <h2 id="review-and-stage-changes">Review and stage changes</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Keys</th><th>Action</th></tr></thead>
          <tbody>
            <tr><td><kbd>[h</kbd>, <kbd>]h</kbd></td><td>Move between hunks</td></tr>
            <tr><td><kbd>v</kbd></td><td>Select changed lines</td></tr>
            <tr><td><kbd>s</kbd>, <kbd>u</kbd>, <kbd>x</kbd></td><td>Stage, unstage, or discard the selected line or range</td></tr>
            <tr><td><kbd>S</kbd>, <kbd>U</kbd>, <kbd>X</kbd></td><td>Stage, unstage, or discard the current hunk</td></tr>
            <tr><td><kbd>W</kbd></td><td>Toggle diff wrapping</td></tr>
            <tr><td><kbd>L</kbd></td><td>Open the complete patch in a scratch buffer</td></tr>
          </tbody>
        </table></div>
        <p>Discard operations ask for confirmation. Git authentication uses your existing SSH agent or credential helper.</p>
      </section>

      <section>
        <h2 id="compare-revisions-side-by-side">Compare revisions side by side</h2>
        <Callout title="Available in Red v0.13.0 and later"><kbd>:GitDiff</kbd> requires Red v0.13.0 or later.</Callout>
        <CodeBlock language="red-command">{`:GitDiff working\n:GitDiff staged\n:GitDiff main..feature\n:GitDiff HEAD~2 -- src/lib.rs`}</CodeBlock>
        <p><kbd>:GitDiff</kbd> opens the Git workspace on a comparison. <code>working</code> shows unstaged changes and <code>staged</code> or <code>cached</code> shows the index. A revision such as <code>HEAD~2</code>, a range such as <code>main..feature</code>, or two revisions select that comparison. Put paths after <code>--</code>, and quote a path that contains spaces.</p>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Keys</th><th>Action</th></tr></thead>
          <tbody>
            <tr><td><kbd>Tab</kbd></td><td>Focus the diff</td></tr>
            <tr><td><kbd>v</kbd></td><td>Switch between paired columns and unified rows</td></tr>
            <tr><td><kbd>h</kbd>, <kbd>l</kbd></td><td>Choose the old or new column</td></tr>
            <tr><td><kbd>p</kbd></td><td>Open the focused version in a read-only split</td></tr>
            <tr><td><kbd>:q</kbd></td><td>Close the preview and return to the diff</td></tr>
            <tr><td><kbd>q</kbd></td><td>Return to the regular workspace</td></tr>
          </tbody>
        </table></div>
        <p>Comparison views never stage or write anything. Use the regular workspace to stage changes. Very narrow panes show unified rows even in the paired layout.</p>
      </section>

      <section>
        <h2 id="create-a-commit">Create a commit</h2>
        <p>Press <kbd>Space c c</kbd> to open the commit editor. Its first lines show the current branch and staged files. Write the message, then use <kbd>:w</kbd> or <kbd>:wq</kbd> to submit it. <kbd>:q</kbd> cancels.</p>
        <p>The commit menu can draft a message from the staged diff when Codex is installed and authenticated. This uses Codex even when the Agent pane uses Claude Code. Red places the draft in the editor so you can change it before committing.</p>
      </section>

      <section>
        <h2 id="use-repository-operations">Use repository operations</h2>
        <p>The workspace also exposes fetch, pull, push, branches, remotes, tags, stashes, worktrees, logs, reset, and interactive rebase. Open the action list with <kbd>?</kbd> instead of memorizing every binding.</p>
      </section>
    </>,
  },
  {
    ...docMetadata("agent"),
    render: () => <>
      <section>
        <h2 id="choose-a-provider">Choose a provider</h2>
        <p>The Agent pane runs on Codex by default. From Red v0.13.0, it can run on Claude Code instead. You choose the provider when Red starts. The models and conversation history belong to that provider, and both use the same Red editor tools and save decisions.</p>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Feature</th><th>Codex</th><th>Claude Code</th></tr></thead>
          <tbody>
            <tr><td>Agent pane</td><td>Yes, the default</td><td>Yes, with <InlineCode language="toml">backend = &quot;claude&quot;</InlineCode></td></tr>
            <tr><td>Inline assist (<kbd>Space i</kbd>)</td><td>Yes</td><td>No, uses Codex</td></tr>
            <tr><td>Git commit messages</td><td>Yes</td><td>No, uses Codex</td></tr>
            <tr><td><a className="text-link" href="#ask-flare">Flare</a> (<kbd>Alt-g</kbd>)</td><td>Yes</td><td>Yes</td></tr>
          </tbody>
        </table></div>
        <p>The Claude Code pane works without Codex installed. Inline assist and generated commit messages still need Codex.</p>
      </section>

      <section>
        <h2 id="set-up-codex">Set up Codex</h2>
        <p>Codex requires Codex CLI 0.144.1 or newer. Install Codex, authenticate it, and run Red's offline prerequisite check:</p>
        <CodeBlock language="shell">{`codex login\nred --agent-check --strict`}</CodeBlock>
        <p>Red starts <InlineCode language="shell">codex app-server --stdio</InlineCode> when the first Agent session needs it. If startup fails, Red keeps your prompt so you can fix the setup and retry.</p>
      </section>

      <section>
        <h2 id="set-up-claude-code">Set up Claude Code</h2>
        <Callout title="Available in Red v0.13.0 and later">Use <strong>Red v0.13.0 or later</strong> and Claude Code 2.1.322 or newer.</Callout>
        <p>Sign in, check the setup, and try it for one launch:</p>
        <CodeBlock language="shell">{`claude auth login\nred --agent-check --strict -c agent.backend=claude\nred -c agent.backend=claude`}</CodeBlock>
        <p>To keep the choice, add it to <code>config.toml</code> and restart Red:</p>
        <CodeBlock language="toml">{`[agent]\nbackend = "claude"\n# claude_command = "/absolute/path/to/claude"`}</CodeBlock>
        <p><InlineCode language="shell">red --agent-check</InlineCode> checks the selected executable and version offline. If a prompt fails to sign in, run <InlineCode language="shell">claude auth status</InlineCode>. Red uses the CLI&apos;s login or inherited API credentials. Claude Code uses its configured tools, hooks and MCP servers. Configure permissions in Claude Code.</p>
        <p>The <code>command</code>, <code>args</code>, <code>env</code>, <code>enabled_mcp_servers</code>, and <code>enabled_codex_features</code> agent settings apply to Codex only.</p>
      </section>

      <section>
        <h2 id="use-the-agent-workspace">Use the Agent workspace</h2>
        <ol className="docs-steps">
          <li><span>1</span><div><strong>Open Agent.</strong><p>Press <kbd>Space A</kbd> or run <kbd>:Agent</kbd>.</p></div></li>
          <li><span>2</span><div><strong>Write the request.</strong><p>Press <kbd>Enter</kbd> to send. Use <kbd>Alt+Enter</kbd>, <kbd>Shift+Enter</kbd>, or <kbd>Ctrl+J</kbd> for a newline.</p></div></li>
          <li><span>3</span><div><strong>Follow the work.</strong><p>The transcript streams the response and groups tool activity for the turn. Press <kbd>Ctrl-c</kbd> to interrupt.</p></div></li>
          <li><span>4</span><div><strong>Inspect the result.</strong><p>Expand Activity to check command output. Use <kbd>:AgentHistory</kbd> to inspect attributed transactions.</p></div></li>
        </ol>
        <p>Press <kbd>Alt+m</kbd> in the Agent pane or run <kbd>:AgentModel</kbd> to choose the model and reasoning effort for that conversation. This works with both providers. With Codex, it doesn't change your global Codex settings.</p>
        <p>The pane docks on the left, between the file tree and the editor, and sizes itself to the terminal. On a terminal too narrow to share, it covers the screen while you use it. With the pane focused, <kbd>Ctrl-w L</kbd> moves it to the right; Red remembers the side for each workspace. The row under the composer lists <kbd>Alt-s</kbd> sessions, <kbd>Alt-n</kbd> new, and <kbd>Alt-c</kbd> clear.</p>
        <p>When the agent uses Red’s editor tools to edit a file you've changed but not saved, Red asks before saving your changes. With Claude Code, you can apply the edit without saving, apply and save, or decline it. Edits through Red change only the lines they need, so your cursor stays on its text, and one <kbd>u</kbd> undoes the whole edit.</p>
      </section>

      <section>
        <h2 id="ask-flare">Ask Flare</h2>
        <Callout title="Available in Red v0.18.0 and later">Flare uses the agent you configured, Codex or Claude Code.</Callout>
        <p>Press <kbd>Alt-g</kbd> and tell the editor what you want in your own words, such as "open a terminal next to my file", "comment out the main function" or "where is the status line?". Flare does it, points at it or names the key.</p>
        <div className="docs-key-grid">
          <div><kbd>Enter</kbd><span>Ask</span></div>
          <div><kbd>u</kbd><span>Take back what the last request did</span></div>
          <div><kbd>Tab</kbd><span>Continue in the Agent pane</span></div>
          <div><kbd>Esc</kbd><span>Close Flare</span></div>
        </div>
        <p>Flare asks before it saves, deletes, quits or follows a link out of Red. It never sends what is in your files or terminals. It does send names of files and terminals, your window layout, the available commands and a few settings. <a className="text-link" href="https://github.com/codersauce/red/blob/v0.18.0/docs/GETTING_STARTED.md#asking-the-editor" target="_blank" rel="noreferrer">See everything Flare sends</a>.</p>
        <p>To choose its model, set <code>flare_model</code> under <code>[agent]</code> and restart Red. <code>disable_ai = true</code> turns Flare off.</p>
      </section>

      <section>
        <h2 id="watch-commands-in-terminals">Watch commands in terminals</h2>
        <Callout title="Available in Red v0.18.0 and later">Agents run commands in Red's terminals on macOS 13 or later and on Linux. This isn't available on Windows, in Revide or in the Nix package yet.</Callout>
        <p>Codex and Claude Code can run builds, tests and servers in terminals that you can watch. Turn on Follow with <kbd>Alt-f</kbd> in the Agent pane, and a new terminal opens in a split below your file once its command has run for a moment.</p>
        <div className="docs-key-grid">
          <div><kbd>Alt-t</kbd><span>Go from the Agent pane to the latest terminal</span></div>
          <div><kbd>Ctrl-w Enter</kbd><span>Take control of the terminal, or return it</span></div>
          <div><kbd>Ctrl-w Tab</kbd><span>Show the next terminal</span></div>
          <div><kbd>Ctrl-w [</kbd><span>Freeze the output to search and copy it</span></div>
        </div>
        <p>Codex commands stay in Codex's sandbox and follow your Codex rules. Claude Code commands run without a sandbox, and Red asks once for each exact command and directory in a conversation.</p>
        <p>From v0.18.1, Claude Code commands also follow your <code>Bash</code> permission rules here. A <code>deny</code> rule stops the whole line, also when only one part of it matches. An <code>ask</code> rule makes Red ask every time, and <code>allow</code> rules don't save a question. When Red can't compare a command with your rules, for example because of variables, <code>sudo</code> or a <code>PreToolUse</code> hook for <code>Bash</code>, it asks. As in Claude Code, a rule doesn't see what a script or <code>make</code> runs, or which files a program opens that the line doesn't name. In v0.18.0, these rules don't apply in Red's terminals.</p>
        <p>Your <Link href="/docs/editor/windows#open-a-terminal">own terminals</Link> stay private until you share them. Mention one by name, as in "why did this fail in @shell?", and the agent can read it, earlier output included. It runs commands there only after you choose <strong>Hand over</strong>. Those commands run as you, without a sandbox. <kbd>Ctrl-w Enter</kbd> takes the terminal back, and pressing it again stops the agent from reading it. From v0.18.1, a message that waits in the queue shares a terminal only when it is sent, and until then <kbd>Ctrl-w Enter</kbd> in that terminal takes it back.</p>
        <p><a className="text-link" href="https://github.com/codersauce/red/blob/v0.18.0/docs/AGENT_WORKFLOW.md#commands-in-reds-terminals" target="_blank" rel="noreferrer">Read the complete terminal and sharing rules</a>.</p>
      </section>

      <section>
        <h2 id="show-pictures">Show pictures to your agent</h2>
        <Callout title="Available in Red v0.18.0 and later">Your terminal needs image support to draw the pictures. Otherwise, Red shows their names.</Callout>
        <p>In Insert mode, press <kbd>Ctrl-v</kbd> to attach the picture on your clipboard, or paste the path of a PNG, JPEG or GIF file. The draft names each picture, such as <code>[Image #1]</code>. Delete the name to remove the picture. Pictures that you send and that the agent opens appear in the conversation.</p>
        <p><kbd>Ctrl-v</kbd> reads the clipboard of the computer that runs Red. Over SSH or in a detached session, attach a file by its path.</p>
      </section>

      <section>
        <h2 id="continue-a-previous-conversation">Continue a previous conversation</h2>
        <Callout title="Available in Red v0.10.0 and later">Use <strong>Red v0.10.0 or later</strong> to resume conversations after relaunching and to browse previous Codex sessions.</Callout>
        <p>Quitting Red doesn't end the conversation. The next time you open Red in the same workspace with the same provider, the pane picks up the same conversation. Codex and Claude Code keep separate histories. Run <kbd>:AgentNew</kbd> to start fresh instead. Only one Red at a time drives a workspace's conversation; a second editor opened in the same workspace starts its own thread.</p>
        <p>Press <kbd>Alt-s</kbd> in the Agent pane or run <kbd>:AgentSessions</kbd> to browse previous sessions. With Claude Code, the list holds the Claude conversations Red created in this workspace; Red leaves your other Claude conversations alone. With Codex, the tabs under the search field choose what's listed:</p>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Tab</th><th>Lists</th></tr></thead>
          <tbody>
            <tr><td><strong>Red</strong></td><td>Red sessions started in this workspace</td></tr>
            <tr><td><strong>This workspace</strong></td><td>Every Codex session started in this workspace</td></tr>
            <tr><td><strong>All Codex</strong></td><td>Every interactive Codex session</td></tr>
          </tbody>
        </table></div>
        <p>Press <kbd>Tab</kbd> or <kbd>Shift-Tab</kbd> to switch tabs. Type to search session titles; Red then searches conversation text, which takes longer. Press <kbd>Alt-p</kbd> to peek at the selected session's latest exchange and <kbd>Enter</kbd> to continue it. A Red session from this workspace resumes in place; any other session continues in a new thread that starts from its recent history. <kbd>Esc</kbd> returns to your conversation and its unsent draft.</p>
        <p>If the provider stops in the middle of a reply, the pane keeps what already streamed and holds queued follow-ups. Choose <strong>Retry the message</strong>, <strong>Ask Codex to continue where it stopped</strong> (the label names your provider), or <strong>Leave it here</strong>, or run <kbd>:AgentRecover</kbd>. <kbd>:AgentSendQueued</kbd> sends held prompts. Edits the interrupted turn made stay applied.</p>
      </section>

      <section>
        <h2 id="ask-about-the-current-code">Ask about the current code</h2>
        <p>Press <kbd>Space i</kbd> for inline assist. In Normal mode, Red targets the enclosing function when syntax information is available and otherwise uses the current line. Visual and Visual Line modes use the exact selection. Visual Block isn't supported.</p>
        <p>Inline assist always uses Codex, even when the Agent pane uses Claude Code. An exact edit can apply immediately while its original popup remains in the foreground. The result is one <strong>unsaved, undoable</strong> editor transaction. Background results and wider same-file proposals wait for review. In the diff, press <kbd>a</kbd> to apply or <kbd>d</kbd> to decline; <kbd>Enter</kbd> opens the review but doesn't approve it.</p>
        <Callout title="Full Agent and inline assist write differently" tone="warning">Full Agent file tools save their editor changes to disk. Inline code edits remain unsaved until you save the buffer. Comments and explanations don't change source text.</Callout>
      </section>

      <section>
        <h2 id="understand-the-boundary">Understand the boundary</h2>
        <p>From v0.14.0, the Agent pane uses native Codex by default. Red asks you to trust the workspace before the first native session. Check the installed Codex sandbox and approval settings. Permitted commands can run without prompting. Start with <code>red -c agent.native_codex=false</code> for editor-only Codex sessions.</p>
        <p>Save before running tests. Native commands and patches use files on disk and can change them outside Red’s undo history, Follow and Changes. Review external changes before saving. Inline assist remains restricted to a read-only Codex session and Red’s edit review.</p>
        <p>Red’s editor tools read the latest buffer contents and check revisions before applying edits. Their workspace and sensitive-path restrictions do not apply to native commands.</p>
        <p>Configured Codex MCP servers and Codex features are disabled unless you name them in <code>enabled_mcp_servers</code> or <code>enabled_codex_features</code>.</p>
      </section>

      <section>
        <h2 id="return-to-earlier-work">Return to earlier work</h2>
        <p>Press <kbd>Space H</kbd> or run <kbd>:InlineHistory</kbd> to browse inline prompts, answers, ready edits, and applied changes. Press <kbd>Space N</kbd> to reopen the latest completed inline result.</p>
        <p>Agent conversation state and inline history participate in Red's recovery snapshots. After a restart, Red resumes the persisted Codex or Claude Code conversation when possible. If it can't, the old transcript remains visible as archived context and the next prompt begins a new session. To return to an older Agent conversation, see <a className="text-link" href="#continue-a-previous-conversation">Continue a previous conversation</a>.</p>
      </section>
    </>,
  },
  {
    ...docMetadata("configuration"),
    render: () => <>
      <section>
        <h2 id="start-with-a-small-file">Start with a small file</h2>
        <p>Red works without a configuration file. On macOS and Linux, create <code>~/.config/red/config.toml</code> when you want to override a default. The welcome screen can create a starter file without replacing existing settings.</p>
        <CodeBlock language="toml">{`theme = "red.json"\nscrolloff = 8\n\n[search]\nignorecase = true\nsmartcase = true\n\n[keys.normal]\n"Ctrl-s" = "Save"`}</CodeBlock>
        <p>Your file is layered over Red's embedded configuration, so it doesn't need to repeat unchanged settings.</p>
      </section>

      <section>
        <h2 id="check-a-change">Check a change</h2>
        <CodeBlock language="shell">{`red --check-config\nred -c 'wrap = false' path/to/file`}</CodeBlock>
        <p><InlineCode language="shell">--check-config</InlineCode> validates the effective user configuration and exits. The repeatable <InlineCode language="shell">-c</InlineCode> option applies a TOML override for one invocation.</p>
      </section>

      <section>
        <h2 id="common-sections">Common sections</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Section</th><th>Controls</th></tr></thead>
          <tbody>
            <tr><td>Top level</td><td>Editing model, theme, tab stops, wrapping, scrolling, line numbers, Markdown rendering, release notes, diagnostics, and disabled plugins</td></tr>
            <tr><td><InlineCode language="toml">[search]</InlineCode></td><td>Incremental search, highlighting, wrapping, and case behavior</td></tr>
            <tr><td><InlineCode language="toml">[completion]</InlineCode></td><td>Automatic completion, buffer words, prefix length, and menu timing</td></tr>
            <tr><td><InlineCode language="toml">[agent]</InlineCode></td><td>Agent provider (Codex or Claude Code), executable paths, inline review behavior, followed tool calls, plugin commands granted to the agent, and explicitly enabled Codex integrations</td></tr>
            <tr><td><InlineCode language="toml">[appearance]</InlineCode></td><td>A light and dark theme pair that follows the terminal</td></tr>
            <tr><td><InlineCode language="toml">[updates]</InlineCode></td><td>Whether Red installs updates in the background, only announces them, or doesn't check</td></tr>
            <tr><td><InlineCode language="toml">[clipboard]</InlineCode></td><td>Where yanks and copies go: the native clipboard, OSC 52 through the terminal, or nowhere</td></tr>
            <tr><td><InlineCode language="toml">[keys.MODE]</InlineCode></td><td>Mode-specific keybindings and chords</td></tr>
            <tr><td><InlineCode language="toml">[languages.ID]</InlineCode></td><td>Detection, comments, indentation, grammar, and language-server settings</td></tr>
            <tr><td><InlineCode language="toml">[plugin_config.ID]</InlineCode></td><td>Settings owned by an enabled plugin</td></tr>
          </tbody>
        </table></div>
        <p><a className="text-link" href="https://github.com/codersauce/red/blob/main/default_config.toml" target="_blank" rel="noreferrer">Open the commented default configuration</a></p>
      </section>

      <section>
        <h2 id="choose-the-editing-model">Choose the editing model</h2>
        <CodeBlock language="toml">{`editing_model = "helix" # "vim" (default) or "helix"`}</CodeBlock>
        <p>From Red v0.13.0, <code>editing_model</code> selects Vim or Helix keys for document windows. It takes effect after a restart. See <Link href="/docs/editor/helix">Edit with Helix keys</Link>.</p>
      </section>

      <section>
        <h2 id="set-tab-stops-and-indentation">Set tab stops and indentation</h2>
        <Callout title="Available in Red v0.13.0 and later">Earlier releases use one <code>indent_width</code> per language for tabs and indentation. Existing <code>indent_width</code> settings keep working as the default widths.</Callout>
        <p>Set how wide a literal tab looks separately from how far an indent moves. These options work at the top level, under <InlineCode language="toml">[languages.ID]</InlineCode>, and with <InlineCode language="shell">-c</InlineCode>. Unset widths use Red&apos;s language defaults.</p>
        <CodeBlock language="toml">{`tabstop = 8       # Display width of a literal tab\nshiftwidth = 4    # Indent step; 0 follows tabstop\nsofttabstop = -1  # Tab and Backspace step; negative follows shiftwidth\nexpandtab = true  # Write spaces for new indentation\n\n[languages.go]\nexpandtab = false`}</CodeBlock>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Setting</th><th>Effect</th></tr></thead>
          <tbody>
            <tr><td><code>vartabstop</code>, <code>varsofttabstop</code></td><td>Variable hard or soft stop widths, such as <code>[4, 8]</code>; the final width repeats</td></tr>
            <tr><td><code>smarttab</code></td><td>Use <code>shiftwidth</code> for Tab and Backspace in leading whitespace</td></tr>
            <tr><td><code>shiftround</code></td><td>Shift to an indentation boundary</td></tr>
            <tr><td><code>copyindent</code>, <code>preserveindent</code></td><td>Copy or keep existing indentation characters</td></tr>
          </tbody>
        </table></div>
        <p>Run <kbd>:languages reload</kbd> to apply changed language settings without restarting. Formatters receive the shift width.</p>
      </section>

      <section>
        <h2 id="copy-over-ssh-herdr-and-tmux">Copy over SSH, Herdr, and tmux</h2>
        <p>From Red v0.10.0, yanks, Agent transcript copies, and plugin clipboard writes reach the clipboard of the computer you're typing on. Over SSH, inside Herdr, or in tmux, Red sends them through the terminal with OSC 52; on a local desktop it uses the native clipboard. Your terminal and every multiplexer in between must allow OSC 52 clipboard writes: attach Herdr with <InlineCode language="shell">herdr --remote</InlineCode>, and set <code>set-clipboard on</code> in tmux. Red keeps the text in its register even when delivery fails. To choose the route yourself:</p>
        <CodeBlock language="toml">{`[clipboard]\nbackend = "osc52" # "auto" (default), "native", "osc52", or "none"`}</CodeBlock>
      </section>
    </>,
  },
  {
    ...docMetadata("keybindings"),
    render: () => <>
      <section>
        <h2 id="find-the-current-binding-first">Find the current binding first</h2>
        <p>Press <kbd>F1</kbd> for keyboard help in the current context, or <kbd>Space ?</kbd> for the command palette. Both surfaces show effective bindings after your overrides are applied.</p>
      </section>

      <section>
        <h2 id="map-an-action">Map an action</h2>
        <CodeBlock language="toml">{`[keys.normal]\n"Ctrl-s" = "Save"\n"u" = "Undo"\n\n[keys.insert]\n"Ctrl-s" = "Save"`}</CodeBlock>
        <p>Each mode has its own table. A Normal-mode mapping doesn't change what the same key types in Insert mode.</p>
      </section>

      <section>
        <h2 id="use-sequences-chords-and-plugin-commands">Use sequences, chords, and plugin commands</h2>
        <CodeBlock language="toml">{`[keys.normal]\n"a" = [{ EnterMode = "Insert" }, "MoveRight"]\n"g" = { "d" = "GoToDefinition" }\n"Ctrl-j" = { PluginCommand = "BufferPicker" }`}</CodeBlock>
        <p>Normal-mode bindings are inherited by Visual modes unless you add an explicit binding under <InlineCode language="toml">[keys.visual]</InlineCode>. Red rejects ambiguous plugin leader mappings instead of silently discarding one.</p>
      </section>

      <section>
        <h2 id="control-prefix-hints">Control prefix hints</h2>
        <CodeBlock language="toml">{`[key_hints]\nenabled = true\ndelay_ms = 250`}</CodeBlock>
        <p>Pause after a configured prefix such as <kbd>Space</kbd>, <kbd>Ctrl-w</kbd>, or <kbd>g</kbd> to see the available continuations.</p>
      </section>

      <section>
        <h2 id="diagnose-terminal-shortcuts">Diagnose terminal shortcuts</h2>
        <CodeBlock language="shell">red keys</CodeBlock>
        <p>The diagnostic shows how the current terminal reports key combinations without opening a document or starting Codex. Use <kbd>Ctrl+J</kbd> as the portable newline in Agent composers when a terminal doesn't distinguish modified Enter keys.</p>
      </section>
    </>,
  },
  {
    ...docMetadata("themes"),
    render: () => <>
      <section>
        <h2 id="browse-themes">Browse themes</h2>
        <p>Press <kbd>Space t</kbd> or choose <strong>Browse themes</strong> from the command palette. Moving through the picker previews each theme. <kbd>Esc</kbd> restores the original; <kbd>Enter</kbd> selects and persists the highlighted theme.</p>
        <p>Red&apos;s own theme comes in two versions: <code>red.json</code>, the dark default, and <code>red-light.json</code>, added in Red v0.13.0.</p>
      </section>

      <section>
        <h2 id="follow-the-terminal-between-light-and-dark">Follow the terminal between light and dark</h2>
        <Callout title="Available in Red v0.13.0 and later">Automatic light and dark switching requires Red v0.13.0 or later.</Callout>
        <ol className="docs-steps">
          <li><span>1</span><div><strong>Open the pair setup.</strong><p>Press <kbd>Space t</kbd>, then <kbd>Ctrl+t</kbd>.</p></div></li>
          <li><span>2</span><div><strong>Turn it on.</strong><p>Check <strong>Enable automatic switching</strong>. Red keeps your current theme in the slot that matches its background and suggests <code>red-light</code> or <code>red</code> for the other.</p></div></li>
          <li><span>3</span><div><strong>Pick each theme.</strong><p><kbd>Tab</kbd> switches between the Light and Dark slots, <kbd>Ctrl+r</kbd> switches between matching and all themes, and <kbd>Enter</kbd> saves the selected theme for that slot. <kbd>Alt+/</kbd> shows the shortcuts.</p></div></li>
        </ol>
        <p>The picker saves the pair in <code>config.toml</code>:</p>
        <CodeBlock language="toml">{`theme = "red.json"\n\n[appearance]\nmode = "terminal"\nlight_theme = "red-light.json"\ndark_theme = "red.json"`}</CodeBlock>
        <p>Red uses <code>theme</code> at startup and switches when the terminal reports an appearance change. If the terminal stays silent or a theme can&apos;t load, Red keeps the last working theme. Reports through a multiplexer or remote connection depend on that connection.</p>
      </section>

      <section>
        <h2 id="build-on-another-theme">Build on another theme</h2>
        <p>From Red v0.13.0, a theme can inherit another with <code>extends</code>, so it only lists what changes:</p>
        <CodeBlock language="json" title="themes/my-red.json">{`{\n  "name": "my-red",\n  "extends": "red.json",\n  "colors": { "editor.background": "#FFFFFF" }\n}`}</CodeBlock>
        <p>Red finds the parent like any theme: your configuration directory first, then the bundled themes. <code>colors</code> merge key by key, the child&apos;s <code>tokenColors</code> override the same scopes from the parent, and <code>type</code> comes from the parent unless the child sets it. Inheritance follows at most four parents. <InlineCode language="shell">red --print-config</InlineCode> prints the resolved theme after the configuration.</p>
      </section>

      <section>
        <h2 id="set-a-theme-directly">Set a theme directly</h2>
        <CodeBlock language="toml">theme = "red.json"</CodeBlock>
        <p>Add the filename to <code>config.toml</code>. Run <InlineCode language="shell">red --runtime-files</InlineCode> to list every visible theme and its source.</p>
      </section>

      <section>
        <h2 id="customize-a-bundled-theme">Customize a bundled theme</h2>
        <CodeBlock language="shell">{`red --eject themes/red.json\nred --runtime-files`}</CodeBlock>
        <p>The ejected file is placed in the <code>themes</code> directory under Red's configuration directory. A user file shadows the bundled theme with the same name until you remove it. Use <InlineCode language="shell">--eject-force</InlineCode> only when you intend to replace an existing custom copy.</p>
      </section>
    </>,
  },
  {
    ...docMetadata("plugins"),
    render: () => <>
      <section>
        <h2 id="inspect-what-red-loaded">Inspect what Red loaded</h2>
        <CodeBlock language="shell">{`red --runtime-files\nred --self-check\nred plugin list`}</CodeBlock>
        <p>From Red v0.13.0, all 13 bundled plugins run on Lua 5.5, each in its own VM. <InlineCode language="shell">--runtime-files</InlineCode> shows visible plugins and themes with their source. <InlineCode language="shell">--self-check</InlineCode> reports the activation status of bundled plugins. <InlineCode language="shell">red plugin list</InlineCode> lists installed external packages.</p>
      </section>

      <section>
        <h2 id="inspect-plugins-in-the-current-session">Inspect plugins in the current session</h2>
        <p>In Red v0.9.1 and later, run <InlineCode language="red-command">:plugin-status</InlineCode> or choose <strong>Plugin status</strong> from the command palette. The picker shows configured plugins as active, starting, loads on first use, disabled, or quarantined, and identifies rejected reloads. Problems appear first; the preview includes the full reason and recovery guidance.</p>
        <p>Use this view when a plugin command is unavailable or an RPC plugin takes time to initialize. Startup notices explain which command is waiting, and executable failures include the underlying cause. <InlineCode language="shell">red plugin list</InlineCode> runs in a separate process and does not report the running editor&apos;s session state.</p>
      </section>

      <section>
        <h2 id="install-a-package">Install a package</h2>
        <CodeBlock language="shell">{`red plugin catalog\nred plugin install --catalog go-language\nred plugin install owner/repository\nred plugin install --path ~/code/my-red-plugin`}</CodeBlock>
        <p>Catalog packages use immutable release archives with recorded checksums. GitHub and local-path sources remain explicitly unreviewed. Installing a package never grants implicit approval to execute a native Tree-sitter grammar.</p>
        <p>For syntax highlighting, <Link href="/docs/languages/supported">find a language pack</Link> or <Link href="/docs/languages/add">build one from a grammar</Link>.</p>
      </section>

      <section>
        <h2 id="run-plugins-written-in-other-languages">Run plugins written in other languages</h2>
        <p>Starting with Red v0.9.0, external plugins can run as JSON-RPC processes over stdio. They can provide commands, panels, pickers, statusline content, and checked document edits. Install and manage these packages with the same <InlineCode language="shell">red plugin</InlineCode> commands as Lua packages; install any interpreter or executable required by the package separately.</p>
        <p><a className="text-link" href="https://github.com/codersauce/red/blob/v0.9.0/docs/RPC_PLUGIN_PROTOCOL.md" target="_blank" rel="noreferrer">Read the JSON-RPC plugin protocol</a></p>
      </section>

      <section>
        <h2 id="try-json-workbench">Try JSON Workbench</h2>
        <p>JSON Workbench is an example JSON-RPC plugin for live jq previews, result exploration, and undoable transformations. It requires Python 3.9 or newer and <code>jq</code> on <code>PATH</code>. Install it separately from the versioned Red examples:</p>
        <CodeBlock language="shell">{`git clone --branch v0.9.0 --depth 1 https://github.com/codersauce/red.git red-plugin-examples\nred plugin install --path ./red-plugin-examples/examples/rpc-json-workbench`}</CodeBlock>
        <p>Restart Red, open a JSON file, and run <InlineCode language="red-command">:JsonWorkbench</InlineCode>. Edit the query document, run <InlineCode language="red-command">:JsonRun</InlineCode>, or enable <InlineCode language="red-command">:JsonLive</InlineCode> for previews as you edit. Use <InlineCode language="red-command">:JsonApply</InlineCode> to apply a successful result, <InlineCode language="red-command">:JsonUndo</InlineCode> to restore the source, and <InlineCode language="red-command">:JsonCancel</InlineCode> to stop a live or panel preview. Foreground <InlineCode language="red-command">:JsonRun</InlineCode> and <InlineCode language="red-command">:JsonQuery</InlineCode> commands finish or reach their query timeout before another command can run in that plugin.</p>
        <p><a className="text-link" href="https://github.com/codersauce/red/blob/v0.9.0/examples/rpc-json-workbench/README.md" target="_blank" rel="noreferrer">See JSON Workbench commands and configuration</a></p>
      </section>

      <section>
        <h2 id="enable-update-or-remove-a-package">Enable, update, or remove a package</h2>
        <CodeBlock language="shell">{`red plugin disable replay\nred plugin enable replay\nred plugin update replay\nred plugin update --all\nred plugin remove replay\nred plugin remove replay --purge`}</CodeBlock>
        <p>Ordinary removal preserves the plugin's namespaced data for a later reinstall. <InlineCode language="shell">--purge</InlineCode> deletes that data as well. Failed updates leave the previous installation active.</p>
      </section>

      <section>
        <h2 id="customize-a-bundled-plugin">Customize a bundled plugin</h2>
        <CodeBlock language="shell">red --eject plugins/fidget.lua</CodeBlock>
        <p>The copy in your configuration directory shadows the bundled file. Ejecting a plugin with private modules, such as <code>plugins/git.lua</code>, copies its modules too. Remove the copy to return to the version shipped with Red. An ejected <code>.hk</code> copy from an earlier release still takes precedence over the bundled Lua plugin, so remove it to get the current version.</p>
        <p>Plugins that spawn processes through the host API need an explicit allowlist. The bundled Git plugin uses:</p>
        <CodeBlock language="toml">{`[plugin_permissions.git]\nprocess = ["git"]`}</CodeBlock>
      </section>

      <section>
        <h2 id="write-your-own-plugin">Write your own plugin</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Choose</th><th>When</th></tr></thead>
          <tbody>
            <tr><td><Link href="/docs/plugins/lua">Lua</Link></td><td>The default from v0.13.0. Runs inside Red with a version-matched SDK, types, and a fixture runner.</td></tr>
            <tr><td><Link href="/docs/plugins/json-rpc">JSON-RPC</Link></td><td>From v0.9.0. A separate process in any language, such as TypeScript or Python, declared as <InlineCode language="toml">[rpc]</InlineCode> in <code>red-plugin.toml</code>.</td></tr>
            <tr><td><Link href="/docs/husk">Husk</Link></td><td>Existing Husk plugins. They still run, but new plugins should use Lua.</td></tr>
          </tbody>
        </table></div>
      </section>
    </>,
  },
  {
    ...docMetadata("lua-plugins"),
    render: () => <>
      <section>
        <h2 id="create-a-plugin">Create a plugin</h2>
        <Callout title="Learn by building">Watch or read <Link href="/docs/plugins/margin-notes">Build Margin Notes</Link> to write a complete plugin with storage, events, a picker, and tests.</Callout>
        <p>Red v0.13.0 runs plugins on Lua 5.5 and ships a version-matched SDK. The interpreter is built into Red, so there&apos;s nothing else to install. Scaffold a package with a command and a test, then check and test it:</p>
        <CodeBlock language="shell">{`red plugin new say-hello\nred plugin check say-hello\nred plugin test say-hello`}</CodeBlock>
        <p>The package has a manifest, an entry file, a test, and LuaLS settings:</p>
        <CodeBlock language="toml" title="say-hello/red-plugin.toml">{`[plugin]\nid = "say-hello"\nname = "Say Hello"\nversion = "0.1.0"\nred_api = "^0.23.0"\nentry = "init.lua"`}</CodeBlock>
        <CodeBlock language="lua" title="say-hello/init.lua">{`local red = require("red")\n\nred.command {\n    name = "SayHello",\n    title = "Say hello",\n    args = { name = "string?" },\n    result = "string",\n    run = function(ctx, args)\n        local greeting = "Hello, " .. (args.name or "world")\n        ctx.ui.message(greeting)\n        return greeting\n    end,\n}`}</CodeBlock>
        <p>Lua packages need <InlineCode language="toml">red_api = &quot;^0.23.0&quot;</InlineCode> or later.</p>
      </section>

      <section>
        <h2 id="try-it-before-you-install-it">Try it before you install it</h2>
        <CodeBlock language="shell">{`red plugin try say-hello SayHello name=Lua\nred plugin try say-hello SayHello --args '{"name":"Lua"}' --json`}</CodeBlock>
        <p><code>try</code> runs the command in a disposable editor and reports the final screen and state. With <InlineCode language="shell">--json</InlineCode>, <code>data</code> holds the result; a failure has <code>ok = false</code>, a diagnostic, and a nonzero exit code.</p>
        <p>When it works, install the package from its directory, open Red, and run <kbd>:SayHello</kbd> or <kbd>:SayHello name=Lua</kbd>. The command is also in the command palette and can be bound to a key.</p>
        <CodeBlock language="shell">red plugin install --path ./say-hello</CodeBlock>
      </section>

      <section>
        <h2 id="write-commands-and-handlers">Write commands and handlers</h2>
        <p>Red runs each handler as a coroutine. A request such as <code>ctx.buffers.list()</code> suspends the handler while Red keeps handling input. A failed request returns <code>nil, err</code>; return that pair to show the user an expected failure. This picker lists open buffers and opens the one you choose:</p>
        <CodeBlock language="lua">{`local red = require("red")\n\nred.command {\n  name = "JumpBuffer",\n  title = "Jump to an open buffer",\n  run = function(ctx)\n    local buffers, err = ctx.buffers.list()\n    if buffers == nil then return nil, err end\n\n    local chosen, pick_err = ctx.ui.pick(buffers, { title = "Buffers", label = "name" })\n    if chosen == nil then return nil, pick_err end\n    ctx.buffers.open(chosen.id)\n  end,\n}`}</CodeBlock>
        <ul>
          <li><strong>Commands:</strong> <code>red.command</code> takes <code>name</code>, <code>title</code>, and <code>run</code>, plus optional <code>description</code>, <code>category</code>, <code>aliases</code>, and <code>scope</code>. Declare typed <code>args</code> such as <InlineCode language="lua">{`{ count = "integer", query = "string?" }`}</InlineCode>; a trailing <code>?</code> makes one optional.</li>
          <li><strong>Events:</strong> subscribe with <InlineCode language="lua">{`red.on("file:saved", function(ctx, event) ... end)`}</InlineCode>.</li>
          <li><strong>Interface:</strong> <code>ctx.ui.pick</code> asks for one selection and returns nil on Escape. <code>ctx.ui.picker</code> returns a handle for live updates, and <code>ctx.ui.panel</code> owns a text view.</li>
          <li><strong>State:</strong> keep transient state in Lua locals or <code>red.state</code>. Read settings with <code>ctx.config.get(key)</code> and store durable data with <code>ctx.storage.get(key)</code> and <code>ctx.storage.set(key, value)</code>.</li>
          <li><strong>Positions:</strong> Lua arrays start at one, document edits use zero-based Unicode scalar positions, and LSP positions use UTF-16.</li>
        </ul>
      </section>

      <section>
        <h2 id="find-an-api-or-an-example">Find an API or an example</h2>
        <CodeBlock language="shell">{`red plugin api search 'pick buffer'\nred plugin api describe ui.pick --example\nred plugin api events cursor\nred plugin example @buffer_picker`}</CodeBlock>
        <p><code>api describe</code> accepts a Lua name or an existing Husk action name. <code>example</code> prints a template, its tests with <InlineCode language="shell">--test</InlineCode>, or a bundled plugin&apos;s source.</p>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Template</th><th>What it exercises</th></tr></thead>
          <tbody>
            <tr><td><code>command</code></td><td>Named, typed arguments and a structured result (the default)</td></tr>
            <tr><td><code>picker</code></td><td>A request followed by an interactive selection</td></tr>
            <tr><td><code>edit</code></td><td>A snapshot, a revision-checked Unicode edit, and attributed undo</td></tr>
            <tr><td><code>debounce</code></td><td>Several cursor events with a controlled clock</td></tr>
            <tr><td><code>process</code></td><td>An allowlisted process and a stream of events</td></tr>
            <tr><td><code>model</code></td><td>Reviewing or discarding a suggestion and ignoring an older model reply</td></tr>
            <tr><td><code>agent</code></td><td>A read-only command with a declared result type</td></tr>
          </tbody>
        </table></div>
        <p>Choose one with <InlineCode language="shell">red plugin new PATH --template picker</InlineCode>.</p>
      </section>

      <section>
        <h2 id="test-against-a-disposable-editor">Test against a disposable editor</h2>
        <p><InlineCode language="shell">red plugin test</InlineCode> runs the <code>red.test</code> declarations in the entry file and in Lua files directly under <code>tests/</code>. Each <code>t:run</code> starts a new headless editor with your plugin and the buffers you list.</p>
        <CodeBlock language="lua" title="say-hello/tests/main.lua">{`local red = require("red")\n\nred.test("greets by name", function(t)\n    local state = t:run { command = "SayHello", args = { name = "Lua" } }\n    assert(state.result == "Hello, Lua")\n    assert(table.concat(state.screen, "\\n"):find(state.result, 1, true))\nend)`}</CodeBlock>
        <p>A step can run a command, send an event, press a dialog key, advance the clock, or reload the plugin. The result reports effects, pending requests, timers, returned data, the active text, and rendered rows. Fixtures use controlled process, model, and timer services; check behavior that depends on real Git, a language server, or a model in a disposable workspace.</p>
      </section>

      <section>
        <h2 id="get-types-in-your-editor">Get types in your editor</h2>
        <p>New packages include LuaLS settings and an ignored <code>.red-sdk</code> folder with Red&apos;s declarations. Refresh it after upgrading Red:</p>
        <CodeBlock language="shell">{`red plugin sdk export .\nred plugin sdk path`}</CodeBlock>
        <p>Red adds the library to LuaLS settings for <code>red-plugin.toml</code> workspaces. Completion, hover, and extra type diagnostics come from <code>lua-language-server</code>, which you install separately.</p>
      </section>

      <section>
        <h2 id="let-a-coding-agent-help">Let a coding agent help</h2>
        <CodeBlock language="shell">{`red plugin skill show author\nred plugin skill show port\nred plugin skill setup`}</CodeBlock>
        <p><code>skill show</code> prints a guide that matches the installed Red, for writing (<code>author</code>), porting (<code>port</code>), or using (<code>use</code>) plugins. <code>skill setup</code> writes launcher skills under <code>~/.agents/skills</code>. Red&apos;s built-in Agent can look up the SDK and test a workspace draft without a shell.</p>
        <p>To let the built-in Agent call a command, declare <InlineCode language="lua">agent = true</InlineCode> and a <code>result</code> type on it, then grant that exact command. The command runs against a read-only snapshot.</p>
        <CodeBlock language="toml">{`[agent]\nplugin_commands = ["count-buffers/CountBuffers"]`}</CodeBlock>
      </section>

      <section>
        <h2 id="reload-limits-and-trust">Reload, limits, and trust</h2>
        <p>Red reloads a plugin when its entry, manifest, or a required module changes. If the new version fails to load, the last working version stays active and <InlineCode language="red-command">:plugin-status</InlineCode> shows the failure.</p>
        <p>Installed plugins run in the editor process with a 64 MiB Lua heap per VM. Red provides tables, strings, math, UTF-8, and selected base functions; use Red&apos;s APIs for files and processes. Native modules, unrestricted I/O, the debug library, and bytecode loading aren&apos;t available. Install code from sources you trust.</p>
      </section>

      <section>
        <h2 id="learn-from-the-bundled-plugins">Learn from the bundled plugins</h2>
        <CodeBlock language="shell">{`red --eject plugins/git.lua\nred plugin test @git`}</CodeBlock>
        <p>All 13 bundled plugins are Lua. Ejecting one copies it and its modules into your configuration directory, where it shadows the bundled copy. To port an existing Husk plugin, see <Link href="/docs/husk">Husk</Link>.</p>
      </section>
    </>,
  },
  {
    ...docMetadata("margin-notes"),
    render: () => <MarginNotesTutorial />,
  },
  {
    ...docMetadata("json-rpc-plugins"),
    render: () => <JsonRpcGuide />,
  },
  {
    ...docMetadata("husk"),
    render: () => <>
      <section>
        <h2 id="know-where-husk-stands">Know where Husk stands</h2>
        <Callout title="Lua is the default from Red v0.13.0">All bundled plugins now run on Lua, and new plugins should use the <Link href="/docs/plugins/lua">Lua SDK</Link>. Red keeps loading existing Husk files and packages during a compatibility window.</Callout>
        <ul>
          <li>A stock name such as <code>fidget.hk</code> resolves to its Lua successor.</li>
          <li>An ejected <code>.hk</code> copy in your configuration directory still takes precedence over the bundled Lua plugin, and an explicit custom path loads that file.</li>
          <li>The Lua versions of the bundled plugins read data their Husk versions saved.</li>
        </ul>
        <p>Run <InlineCode language="shell">red --runtime-files</InlineCode> and <InlineCode language="red-command">:plugin-status</InlineCode> to see which file loaded. To move a plugin to Lua, follow the <a className="text-link" href="https://github.com/codersauce/red/blob/v0.13.0/docs/HUSK_TO_LUA.md" target="_blank" rel="noreferrer">Husk to Lua porting guide</a>. <InlineCode language="shell">red plugin api describe ACTION</InlineCode> prints the Lua equivalent of a Husk action.</p>
      </section>

      <section>
        <h2 id="create-the-smallest-plugin">Create the smallest plugin</h2>
        <p>Husk is Red's original embedded scripting language. Place <code>hello.hk</code> in the <code>plugins</code> directory under Red's configuration directory, then register the filename in <code>config.toml</code>:</p>
        <CodeBlock language="toml">{`[plugins]\nhello = "hello.hk"`}</CodeBlock>
        <CodeBlock language="husk">{`#[red::command(\n    name = "HelloWorld",\n    title = "Say hello",\n    category = "Example",\n)]\nfn hello_world() {\n    red::execute("Print", "Hello from Husk");\n}`}</CodeBlock>
        <p>The command is available as <kbd>:HelloWorld</kbd> and through the command palette.</p>
      </section>

      <section>
        <h2 id="keep-plugin-state">Keep plugin state</h2>
        <CodeBlock language="husk">{`struct PluginState {\n    count: i64,\n}\n\n#[red::state]\nfn initial_state() -> PluginState {\n    return PluginState { count: 0 };\n}`}</CodeBlock>
        <p>Read private state with <InlineCode language="husk">red::state()</InlineCode> and update named fields with <InlineCode language="husk">red::state_patch(...)</InlineCode>. Use declaration attributes for commands, fixed events, configuration, and lifecycle hooks; keep <InlineCode language="husk">red::on</InlineCode> for event names known only at runtime.</p>
      </section>

      <section>
        <h2 id="use-the-host-boundary">Use the host boundary</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Function</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td><InlineCode language="husk">red::execute</InlineCode></td><td>Request a fire-and-forget editor action</td></tr>
            <tr><td><InlineCode language="husk">red::request</InlineCode></td><td>Request data and receive one typed callback</td></tr>
            <tr><td><InlineCode language="husk">red::on</InlineCode></td><td>Subscribe to an editor event</td></tr>
            <tr><td><InlineCode language="husk">red::state</InlineCode></td><td>Read the plugin's private typed record</td></tr>
            <tr><td><InlineCode language="husk">red::state_patch</InlineCode></td><td>Update selected state fields</td></tr>
            <tr><td><InlineCode language="husk">red::log</InlineCode></td><td>Write diagnostic information to Red's log</td></tr>
          </tbody>
        </table></div>
        <p>Red remains the owner of buffers, undo history, focus, confirmations, sessions, and filesystem reconciliation. Plugins request attributed operations through the versioned host API rather than changing editor state directly.</p>
        <p><a className="text-link" href="https://github.com/codersauce/red/blob/eb5e2b6be15325abd12adbfac816f7844afff42c/docs/PLUGIN_API.md" target="_blank" rel="noreferrer">Open the complete host API reference</a></p>
      </section>

      <section>
        <h2 id="use-the-standalone-husk-cli">Use the standalone Husk CLI</h2>
        <p>The Husk CLI is built separately from the Red editor binary:</p>
        <CodeBlock language="shell">{`cargo install --path crates/husk-cli\nhusk check script.hk\nhusk run script.hk\nhusk test path/to/package\nhusk repl`}</CodeBlock>
        <p>Standalone Husk grants no ambient filesystem, network, environment, process, clock, or random access. Embedders add capabilities explicitly.</p>
      </section>
    </>,
  },
  {
    ...docMetadata("sessions"),
    render: () => <>
      <section>
        <h2 id="keep-a-live-session-running">Keep a live session running</h2>
        <p>Detach and attach are available on macOS and Linux. Start a named session:</p>
        <CodeBlock language="shell">red --detach=refactor src/main.rs</CodeBlock>
        <p>The terminal attaches immediately. Press <kbd>Ctrl-\</kbd> to leave the TUI while the editor, unsaved buffers, plugins, language servers, running shell jobs, and the Agent process stay alive.</p>
        <CodeBlock language="shell">{`red --attach refactor\nred --stop refactor`}</CodeBlock>
        <p>From v0.18.1, <InlineCode language="shell">red --stop</InlineCode> returns once the session has saved its work and ended, so you can use the name again right away. If that takes more than 10 seconds, it says so and fails. If it can't save your unsaved text, for example because the disk is full, it names the reason and fails, and the session keeps running.</p>
        <p>Only one TUI can attach at a time. Sessions are local to the current OS user and use a private Unix socket rather than a TCP port. Windows supports recovery but not detach and attach.</p>
      </section>

      <section>
        <h2 id="use-the-default-session-name">Use the default session name</h2>
        <CodeBlock language="shell">red --detach src/main.rs</CodeBlock>
        <p>Without an explicit name, Red uses <code>default</code>. Named sessions require the <InlineCode language="shell">--detach=NAME</InlineCode> form so a filename can't be mistaken for a session name.</p>
      </section>

      <section>
        <h2 id="reopen-your-scratchpads">Reopen your scratchpads</h2>
        <p>Run <InlineCode language="shell">red</InlineCode> without file arguments to reopen the last session for the same working directory. From Red v0.13.0, that includes unnamed <code>[No Name]</code> scratchpads with their text and undo history, along with open files, cursors, and splits. Each working directory has its own session.</p>
        <ul>
          <li><kbd>:q</kbd> keeps scratchpads and still checks for unsaved file edits.</li>
          <li><kbd>:q!</kbd> keeps scratchpads and reopens named files from disk next time.</li>
          <li>If the session can&apos;t be saved, Red stays open and shows the error.</li>
        </ul>
        <p>Opening Red with files opens just those files. Quitting that launch can add new scratchpads to the saved session without replacing its buffers and layout.</p>
      </section>

      <section>
        <h2 id="restore-after-a-crash">Restore after a crash</h2>
        <CodeBlock language="shell">red --resume</CodeBlock>
        <p>Recovery is available on every supported platform. Red restores the newest valid snapshot, including dirty buffers, window layout, cursors, registers, marks, undo history, and Agent conversation state. Restored dirty text stays in memory; Red doesn't write it to disk until you save.</p>
        <p>When v0.18.1 or later crashes, the next normal start tells you about unsaved text that <InlineCode language="shell">red --resume</InlineCode> can bring back. In Revide, that is <InlineCode language="shell">revide --resume</InlineCode>. The message returns at each start until you've resumed the text. If you don't need it, resume it and quit with <kbd>:qa!</kbd>.</p>
        <Callout title="Don't resume a running editor" tone="warning">Interactive owners don't currently hold an exclusive recovery lock. Use <InlineCode language="shell">--attach</InlineCode> for a live detached owner and <InlineCode language="shell">--resume</InlineCode> only after the owner has stopped.</Callout>
      </section>

      <section>
        <h2 id="know-which-recovery-path-applies">Know which recovery path applies</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Situation</th><th>Use</th><th>What happens</th></tr></thead>
          <tbody>
            <tr><td>Terminal or SSH disconnect</td><td><InlineCode language="shell">red --attach NAME</InlineCode></td><td>Reconnects to the same live editor owner</td></tr>
            <tr><td>Editor or machine stopped</td><td><InlineCode language="shell">red --resume</InlineCode></td><td>Loads the newest valid atomic snapshot</td></tr>
            <tr><td>Normal clean exit</td><td><InlineCode language="shell">red</InlineCode> in the same directory</td><td>Restores scratchpads, file-backed buffers, views, and split layout</td></tr>
          </tbody>
        </table></div>
      </section>
    </>,
  },
  {
    ...docMetadata("cli"),
    render: () => <>
      <section>
        <h2 id="open-the-editor">Open the editor</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Command</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td><InlineCode language="shell">red [FILES...]</InlineCode></td><td>Open zero or more files</td></tr>
            <tr><td><InlineCode language="shell">red .</InlineCode> or <InlineCode language="shell">red PATH/TO/DIR</InlineCode></td><td>Browse a directory in a read-only editor buffer</td></tr>
            <tr><td><InlineCode language="shell">red -r PATH [FILES...]</InlineCode></td><td>Set the workspace root before opening files</td></tr>
            <tr><td><InlineCode language="shell">red -c TOML [FILES...]</InlineCode></td><td>Apply a repeatable inline configuration override, such as <InlineCode language="shell">-c editing_model=helix</InlineCode></td></tr>
            <tr><td><InlineCode language="shell">red --print-config</InlineCode></td><td>Print the merged configuration and the resolved theme, then exit</td></tr>
            <tr><td><InlineCode language="shell">red --version</InlineCode></td><td>Print the installed version</td></tr>
            <tr><td><InlineCode language="shell">red --help</InlineCode></td><td>Print the generated command reference</td></tr>
          </tbody>
        </table></div>
      </section>

      <section>
        <h2 id="check-the-installation-and-configuration">Check the installation and configuration</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Command</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td><InlineCode language="shell">red --self-check</InlineCode></td><td>Validate the bundled runtime and plugins</td></tr>
            <tr><td><InlineCode language="shell">red update --check</InlineCode></td><td>Check for a newer stable release without replacing the executable</td></tr>
            <tr><td><InlineCode language="shell">red update</InlineCode></td><td>Install the latest stable release for an official standalone installation</td></tr>
            <tr><td><InlineCode language="shell">red --check-config</InlineCode></td><td>Validate the effective user configuration</td></tr>
            <tr><td><InlineCode language="shell">red --agent-check</InlineCode></td><td>Report the selected Agent provider&apos;s prerequisites without installing anything</td></tr>
            <tr><td><InlineCode language="shell">red --agent-check --strict</InlineCode></td><td>Exit nonzero when Agent editing isn't ready</td></tr>
            <tr><td><InlineCode language="shell">red keys</InlineCode></td><td>Show the keyboard protocol and decoded key events</td></tr>
            <tr><td><InlineCode language="shell">red clipboard</InlineCode></td><td>Diagnose clipboard routing without reading or changing clipboard contents</td></tr>
          </tbody>
        </table></div>
      </section>

      <section>
        <h2 id="inspect-and-eject-runtime-assets">Inspect and eject runtime assets</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Command</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td><InlineCode language="shell">red --runtime-files</InlineCode></td><td>List visible plugins and themes with their sources</td></tr>
            <tr><td><InlineCode language="shell">red --eject ASSET</InlineCode></td><td>Copy a bundled plugin or theme into the configuration directory</td></tr>
            <tr><td><InlineCode language="shell">red --eject-force ASSET</InlineCode></td><td>Replace an existing user copy</td></tr>
          </tbody>
        </table></div>
      </section>

      <section>
        <h2 id="manage-sessions">Manage sessions</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Command</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td><InlineCode language="shell">red --detach[=NAME] [FILES...]</InlineCode></td><td>Start a detachable owner and attach this terminal</td></tr>
            <tr><td><InlineCode language="shell">red --attach NAME</InlineCode></td><td>Attach to a local live session</td></tr>
            <tr><td><InlineCode language="shell">red --stop NAME</InlineCode></td><td>Stop a local live session</td></tr>
            <tr><td><InlineCode language="shell">red --resume</InlineCode></td><td>Restore the latest crash-recovery snapshot</td></tr>
          </tbody>
        </table></div>
      </section>

      <section>
        <h2 id="manage-packages-and-languages">Manage packages and languages</h2>
        <CodeBlock language="shell">{`red plugin catalog\nred plugin install [OWNER/REPOSITORY]\nred plugin install --path DIRECTORY\nred plugin install --catalog ID\nred plugin list\nred plugin update ID\nred plugin update --all\nred plugin disable ID\nred plugin enable ID\nred plugin remove ID [--purge]\n\nred language detect [--json] PATH\nred language detect --json --name FILENAME -\nred language trust LANGUAGE_OR_PATH\nred language untrust LANGUAGE_OR_PATH\nred language check-indent FIXTURES.json`}</CodeBlock>
        <p>Packages installed with Nix, Scoop, DEB, or RPM provide the command as <code>red-editor</code>.</p>
      </section>

      <section>
        <h2 id="develop-lua-plugins">Develop Lua plugins</h2>
        <p>From Red v0.13.0. Add <InlineCode language="shell">--json</InlineCode> to <code>check</code>, <code>test</code>, <code>try</code>, and <code>api</code> for a versioned envelope. See <Link href="/docs/plugins/lua">Write a Lua plugin</Link>.</p>
        <CodeBlock language="shell">{`red plugin new PATH [--template NAME]\nred plugin check [PATH | @BUNDLED]\nred plugin test [PATH | @BUNDLED]\nred plugin try PATH [COMMAND] [NAME=VALUE...] [--args JSON] [--fixture FILE]\nred plugin api list\nred plugin api search QUERY\nred plugin api describe NAME [--example]\nred plugin api events [QUERY]\nred plugin example [NAME | @BUNDLED] [--test]\nred plugin sdk path\nred plugin sdk export [PATH]\nred plugin sdk print\nred plugin skill show NAME\nred plugin skill setup|status|remove [--dir PATH]`}</CodeBlock>
      </section>

      <section>
        <h2 id="generate-shell-completions">Generate shell completions</h2>
        <p>From Red v0.13.0, <InlineCode language="shell">red completions SHELL</InlineCode> prints a completion script for <code>bash</code>, <code>zsh</code>, <code>fish</code>, <code>powershell</code>, or <code>elvish</code>.</p>
        <CodeBlock language="shell">{`# bash, with the bash-completion package installed\nmkdir -p ~/.local/share/bash-completion/completions\nred completions bash > ~/.local/share/bash-completion/completions/red\n\n# zsh: add ~/.zfunc to fpath before compinit\nmkdir -p ~/.zfunc\nred completions zsh > ~/.zfunc/_red\n\n# fish\nmkdir -p ~/.config/fish/completions\nred completions fish > ~/.config/fish/completions/red.fish`}</CodeBlock>
      </section>
    </>,
  },
  {
    ...docMetadata("vim"),
    render: () => <>
      <section>
        <h2 id="supported-editing-model">Supported editing model</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Area</th><th>Red behavior</th></tr></thead>
          <tbody>
            <tr><td>Modes</td><td>Normal, Insert, Visual, Visual Line, Visual Block, and Command</td></tr>
            <tr><td>Motions</td><td>Basic, word, line, paragraph, sentence, find/till, screen-line, matching-bracket, and structural motions</td></tr>
            <tr><td>Insert mode</td><td>From v0.18.0, <kbd>Ctrl-w</kbd> deletes a word, <kbd>Ctrl-u</kbd> deletes back to the start of the line, <kbd>Ctrl-r</kbd> inserts a register, and <kbd>Ctrl-c</kbd> leaves Insert mode</td></tr>
            <tr><td>Operators</td><td>Delete, change, and yank with supported motions and text objects</td></tr>
            <tr><td>Text objects</td><td>Words, sentences, paragraphs, delimiters, quotes, calls, functions, classes, and comments</td></tr>
            <tr><td>Repeat</td><td>Counts, dot-repeat, macro recording and playback, undo branches, and jump lists</td></tr>
            <tr><td>Selections</td><td>Character, line, block, mouse, and multi-cursor editing with Unicode grapheme boundaries</td></tr>
            <tr><td>Search</td><td>Forward and backward search, history, substitution ranges, flags, and confirmation</td></tr>
            <tr><td>Windows</td><td>Split navigation, movement, resizing, balancing, zoom, and docked-pane focus</td></tr>
          </tbody>
        </table></div>
      </section>

      <section>
        <h2 id="important-differences">Important differences</h2>
        <ul>
          <li>Search and substitution use Rust regular-expression syntax rather than Vim's regex dialect.</li>
          <li>Red implements a documented Ex subset and doesn't run Vimscript.</li>
          <li><kbd>Ctrl-e</kbd> opens the file tree, and <kbd>gW</kbd> toggles wrapping.</li>
          <li>From v0.18.0, a prefix such as <kbd>&quot;a</kbd> selects the register for a yank, delete, change, or paste. Read-only registers such as <kbd>&quot;%</kbd> aren't available.</li>
          <li>A confirmed substitute is one undoable transaction but doesn't become a dot-repeat recipe.</li>
          <li>Shell commands are non-interactive. <InlineCode language="red-command">:read !</InlineCode>, <InlineCode language="red-command">:write !</InlineCode>, and Normal-mode filter operators aren't supported.</li>
        </ul>
      </section>

      <section>
        <h2 id="look-up-exact-behavior">Look up exact behavior</h2>
        <p>The versioned compatibility matrix records supported behavior, intentional differences, and items not yet supported. If you prefer Helix keys, Red v0.13.0 and later can use them instead; see <Link href="/docs/editor/helix">Edit with Helix keys</Link>.</p>
        <p><a className="text-link" href="https://github.com/codersauce/red/blob/main/docs/VIM_COMPATIBILITY.md" target="_blank" rel="noreferrer">Open the complete compatibility matrix</a></p>
      </section>
    </>,
  },
  {
    ...docMetadata("troubleshooting"),
    render: () => <>
      <section>
        <h2 id="start-with-the-narrow-check">Start with the narrow check</h2>
        <div className="docs-table-wrap"><table>
          <thead><tr><th>Problem</th><th>First check</th></tr></thead>
          <tbody>
            <tr><td>Red doesn't start or bundled tools are missing</td><td><InlineCode language="shell">red --self-check</InlineCode></td></tr>
            <tr><td>Configuration fails to load</td><td><InlineCode language="shell">red --check-config</InlineCode></td></tr>
            <tr><td>A plugin or theme looks stale or missing</td><td><InlineCode language="shell">red --runtime-files</InlineCode></td></tr>
            <tr><td>The Agent can't start Codex or Claude Code</td><td><InlineCode language="shell">red --agent-check --strict</InlineCode></td></tr>
            <tr><td>A Lua plugin command fails</td><td><InlineCode language="shell">red plugin check PATH</InlineCode>, then <InlineCode language="red-command">:plugin-status</InlineCode></td></tr>
            <tr><td>A modified Enter shortcut doesn't arrive</td><td><InlineCode language="shell">red keys</InlineCode></td></tr>
            <tr><td>A language server doesn't respond</td><td>Confirm its executable is on <code>PATH</code>, then reopen a matching file</td></tr>
            <tr><td>A previous editor stopped with unsaved work</td><td><InlineCode language="shell">red --resume</InlineCode></td></tr>
          </tbody>
        </table></div>
      </section>

      <section>
        <h2 id="read-messages-and-logs">Read messages and logs</h2>
        <p>Press <kbd>Space m</kbd> or run <kbd>:messages</kbd> to see problems that need your attention, such as a failed save, a file changed on disk, or a disabled plugin. Each item's details give the next step, and it clears once the problem is fixed. From Red v0.10.0, routine feedback stays in the status line, and shell and update output appear in <kbd>:jobs</kbd>. Red writes <code>red.log</code> in its configuration directory by default. Relative <code>log_file</code> paths are resolved from that directory.</p>
      </section>

      <section>
        <h2 id="fix-common-problems">Fix common problems</h2>
        <ul>
          <li><strong>Command not found after installation:</strong> open a new terminal or add the install directory printed by the installer to <code>PATH</code>.</li>
          <li><strong>Language tools are empty:</strong> install the configured server executable. Buffer-word completion still works without a server.</li>
          <li><strong>A bundled theme or plugin behaves like an older copy:</strong> a file in your configuration directory may be shadowing the embedded asset. Check <InlineCode language="shell">red --runtime-files</InlineCode>, then remove or replace the ejected copy.</li>
          <li><strong>An Agent prompt failed to start:</strong> with Codex, update it and run <InlineCode language="shell">codex login</InlineCode>. With Claude Code, update it and run <InlineCode language="shell">claude auth status</InlineCode> or <InlineCode language="shell">claude auth login</InlineCode>. Then retry the preserved prompt.</li>
          <li><strong>A packaged install has no <code>red</code> command:</strong> Nix, Scoop, DEB, and RPM packages install it as <InlineCode language="shell">red-editor</InlineCode>.</li>
          <li><strong>A bundled plugin still behaves like its Husk version:</strong> an ejected <code>.hk</code> copy in your configuration directory takes precedence. Check <InlineCode language="shell">red --runtime-files</InlineCode> and remove it.</li>
          <li><strong>Shift+Enter behaves like Enter:</strong> use <kbd>Ctrl+J</kbd> for a newline and run <InlineCode language="shell">red keys</InlineCode> to see what the terminal sends.</li>
          <li><strong>A dirty file changed on disk:</strong> run <kbd>:diffdisk</kbd>; use <kbd>:e!</kbd>, <kbd>:w file</kbd>, or <kbd>:w!</kbd> only after choosing which version to keep.</li>
          <li><strong>Detach isn't available on Windows:</strong> use <InlineCode language="shell">red --resume</InlineCode> for crash recovery. Live detach and attach currently require macOS or Linux.</li>
        </ul>
      </section>

      <section>
        <h2 id="report-a-reproducible-problem">Report a reproducible problem</h2>
        <p>Include your Red version, operating system, terminal, the smallest reproduction, and the relevant focused-check output. Remove private paths, source, prompts, and credentials before sharing logs.</p>
        <p><a className="text-link" href="https://github.com/codersauce/red/issues" target="_blank" rel="noreferrer">Open a GitHub issue</a></p>
      </section>
    </>,
  },
];

export const docPageBySlug = new Map(docPages.map((page) => [page.slug, page]));
