import Link from "next/link";
import Callout from "./Callout";
import { CodeBlock, InlineCode } from "./Code";

const repository = "https://github.com/codersauce/red-language-packs";

// Compare with lists_bundled_language_ids_in_display_order and src/lsp/config.rs
// in the published Red release when updating this snapshot.
const builtins = [
  ["Bash and shell scripts", "bash", null],
  ["Blood", "blood", "blood lsp"],
  ["Configuration and INI", "cfg, conf, confini, dosini", null],
  ["Diff and patch", "diff", null],
  ["Fish", "fish", "fish-lsp"],
  ["Git commits and configuration", "gitcommit, gitconfig", null],
  ["HTML", "html", null],
  ["Husk", "husk", "red husk lsp --stdio"],
  ["JavaScript and JSX", "javascript, jsx", "typescript-language-server"],
  ["JSON and JSON with comments", "json, jsonc", "vscode-json-language-server"],
  ["Lua", "lua", "lua-language-server"],
  ["Markdown", "markdown", "marksman"],
  ["PowerShell", "powershell", null],
  ["Python", "python", "pyright-langserver"],
  ["Rust", "rust", "rust-analyzer"],
  ["tmux", "tmux", null],
  ["TOML", "toml", "taplo"],
  ["TypeScript and TSX", "typescript, tsx", "typescript-language-server"],
  ["YAML", "yaml", "yaml-language-server"],
] as const;

// Check published IDs with `red plugin catalog`. A pack can exist on main
// before its first release. Server commands come from the matching overlays.
const publishedPacks = [
  ["C", "c", "clangd"],
  ["C#", "c-sharp", "csharp-ls"],
  ["C++", "cpp", "clangd"],
  ["CSS", "css", "vscode-css-language-server"],
  ["Dockerfile and Containerfile", "dockerfile", "docker-langserver"],
  ["Go", "go", "gopls"],
  ["HTML and XHTML", "html", "vscode-html-language-server"],
  ["Java", "java", "jdtls"],
  ["JSON and JSONC", "json", "vscode-json-language-server"],
  ["Kotlin", "kotlin", "kotlin-language-server"],
  ["PHP", "php", "intelephense"],
  ["PowerShell", "powershell", "pwsh"],
  ["SQL", "sql", "sqls"],
  ["Svelte", "svelte", "svelteserver"],
  ["Swift", "swift", "sourcekit-lsp"],
  ["Vue", "vue", "vue-language-server"],
  ["Zig", "zig", "zls"],
] as const;

export function SupportedLanguages() {
  return <>
    <section>
      <h2 id="check-a-file">Check a file</h2>
      <p>Open <kbd>:syntax</kbd> in Red or Revide to see what the editor detected. From a terminal, run the same check on a file or pipe in a sample with a filename.</p>
      <CodeBlock language="shell">{`red language detect --json main.go
printf 'greet = "Hi"\\n' | red language detect --json --name Greeting.elm -`}</CodeBlock>
      <p>Without an Elm pack, Red reports <code>&quot;filetype&quot;:&quot;elm&quot;</code> and <code>&quot;highlighter&quot;:null</code>. It recognizes the file, but has no grammar to color it. Look for a <a href="#published-packs">published pack</a> or <Link href="/docs/languages/add">build the Elm example</Link>.</p>
      <p>If a highlighter is available but colors are missing, use <kbd>:syntax auto</kbd> to clear a manual choice. If colors work but hover or completion fails, check the <Link href="/docs/languages#use-a-language-server">language server</Link>.</p>
    </section>

    <section>
      <h2 id="built-in-highlighting">Built-in highlighting</h2>
      <p>Red v0.18.1 includes these highlighters. To force an ID for the current buffer, run a command such as <kbd>:syntax python</kbd>. Syntax colors work without a language server. A dash means Red has no default server for that row.</p>
      <div className="docs-table-wrap"><table>
        <thead><tr><th>Language</th><th>Highlighter IDs</th><th>Default server</th></tr></thead>
        <tbody>
          {builtins.map(([name, ids, server]) => <tr key={ids}>
            <td>{name}</td><td><code>{ids}</code></td>
            <td>{server ? <code>{server}</code> : "—"}</td>
          </tr>)}
        </tbody>
      </table></div>
      <p>Red includes the Husk server. Install external servers separately on <code>PATH</code>. The default JSON server attaches to <code>.json</code> files. The JSON pack also covers <code>.jsonc</code>. Python has been built in since v0.15.0, including <code>.pyi</code> type stubs.</p>
      <p>Starting with v0.17.0, <Link href="/docs/languages#blood">Blood</Link> highlighting works without a pack. Red starts <code>blood lsp</code> only when it finds <code>blood</code> on <code>PATH</code>.</p>
    </section>

    <section>
      <h2 id="published-packs">Published packs</h2>
      <p>These packs appear in Red’s default catalog. Run <InlineCode language="shell">red plugin catalog</InlineCode> for current availability on your platform. Use the package ID to <Link href="/docs/languages#install-a-language-pack">install a pack</Link>. Each language links to its source and setup instructions.</p>
      <div className="docs-table-wrap"><table>
        <thead><tr><th>Language</th><th>Package ID</th><th>Optional server command</th></tr></thead>
        <tbody>
          {publishedPacks.map(([name, id, command]) => <tr key={id}>
            <td><a href={`${repository}/tree/main/packs/${id}`}>{name}</a></td>
            <td><code>{`${id}-language`}</code></td><td><code>{command}</code></td>
          </tr>)}
        </tbody>
      </table></div>
      <p>HTML, JSON and PowerShell already have built-in colors. Their packs add tools and file associations. For PowerShell, install the PowerShell Editor Services module for <code>pwsh</code>.</p>
      <p>Each pack ships separately. The <a href={`${repository}/tree/main/packs/tmux`}>tmux pack</a> is available from source. Until it appears in your catalog, follow its local build instructions.</p>
    </section>
  </>;
}

export function AddLanguage() {
  return <>
    <section>
      <h2 id="choose-a-highlighter">Choose a highlighter</h2>
      <p>Start with <kbd>:syntax</kbd> on a real file. If Red already has a <Link href="/docs/languages/supported">highlighter or a pack</Link> for the language, try that first. A language server can add completion and diagnostics later.</p>
      <p>For a new extension that uses an existing syntax, add a file association to <Link href="/docs/configuration">your configuration</Link>. For example, if your project writes TOML in <code>.buildspec</code> files, use the bundled TOML grammar.</p>
      <CodeBlock language="toml" title="config.toml">{`[languages.buildspec]
extensions = ["buildspec"]

[languages.buildspec.grammar]
builtin = "toml"`}</CodeBlock>
      <p>Run <kbd>:languages reload</kbd> and open a matching file. You should see <code>buildspec</code> in <kbd>:syntax</kbd>. For a language with its own syntax, such as Elm, continue with a Tree-sitter grammar.</p>
    </section>

    <section>
      <h2 id="get-the-example">Get the Elm example</h2>
      <p>The <a href={repository}>language pack repository</a> includes a small <a href={`${repository}/blob/main/examples/elm.toml`}>Elm example</a>. It gives <code>.elm</code> files colors and line comments. You can try it locally without an Elm compiler or language server.</p>
      <CodeBlock language="shell">{`git clone https://github.com/codersauce/red-language-packs.git
cd red-language-packs`}</CodeBlock>
      <p>To work with Codex, open this checkout and use the <a href={`${repository}/blob/main/.agents/skills/add-red-language/SKILL.md`}><code>$add-red-language</code> skill</a>. You can also follow the steps below by hand.</p>
      <CodeBlock language="text">{`Use $add-red-language to add syntax highlighting for .elm files.
Start with the Elm example, verify the captures, and leave installation to me.`}</CodeBlock>
    </section>

    <section>
      <h2 id="build-the-pack">Build the pack</h2>
      <p>Use Python 3.13, Node.js, a C compiler and Tree-sitter CLI 0.25.10. Run <InlineCode language="shell">tree-sitter --version</InlineCode> to check. If you have Rust and Cargo, you can install the pinned version with <InlineCode language="shell">cargo install tree-sitter-cli --version 0.25.10 --locked</InlineCode>. Set <code>TREE_SITTER</code> to the full path of the matching binary if another version comes first on <code>PATH</code>.</p>
      <p>Arborium supplies the parser and highlighting queries. The repository pins its source and verifies the download. Review the <a href={`${repository}/blob/main/arborium/inventory.json`}>Elm entry in the inventory</a> and its upstream source before building. The builder loads native code to check the parser.</p>
      <CodeBlock language="shell">{`cp -n examples/elm.toml arborium/languages/elm.toml
python3 scripts/arborium.py sync elm
PYTHONPATH=scripts python3 scripts/validate_pack.py packs/elm
PYTHONPATH=scripts python3 scripts/build_grammar.py elm
python3 scripts/arborium.py sync elm --check`}</CodeBlock>
      <p>The TOML file tells the generator what Red needs from the grammar. Sync creates <code>packs/elm/</code>, including the manifest, queries and <code>example/Greeting.elm</code>. The build checks that the sample parses and that the query recognizes the function <code>greet</code> and the greeting string <code>&quot;Hello, &quot;</code>.</p>
    </section>

    <section>
      <h2 id="try-it-in-red">Try it in Red</h2>
      <p>Install the local directory. Red keeps using this checkout, so leave it in place while the pack is installed.</p>
      <CodeBlock language="shell">red plugin install --path packs/elm</CodeBlock>
      <Callout title="Native code runs inside Red" tone="warning">Only approve a grammar you trust. Approval covers this path and the exact bytes of the library. A rebuild that changes those bytes needs a new decision.</Callout>
      <p>If you trust the build, approve the language ID <code>elm</code> and open the sample.</p>
      <CodeBlock language="shell">{`red language trust elm
red language detect --json packs/elm/example/Greeting.elm
red packs/elm/example/Greeting.elm`}</CodeBlock>
      <p>Look for <code>&quot;highlighter&quot;:&quot;elm&quot;</code>. In Red, check that the comment, function and string have different colors. If you already had the file open, run <kbd>:languages reload</kbd> and <kbd>:syntax auto</kbd>. Check <kbd>:messages</kbd> for a rejected grammar or query.</p>
      <p>To remove the example, quit Red and run these commands before deleting the checkout.</p>
      <CodeBlock language="shell">{`red language untrust elm
red plugin remove elm-language`}</CodeBlock>
    </section>

    <section>
      <h2 id="adapt-the-example">Adapt the example</h2>
      <p>Start in a clean checkout. Find your language in <code>arborium/inventory.json</code>. For an eligible grammar, copy <code>examples/elm.toml</code> to <code>arborium/languages/ID.toml</code> using its inventory ID. Change the following fields before running sync.</p>
      <ol>
        <li><strong>Choose names and files.</strong> Give the package a unique ID such as <code>elm-language</code>. Match <code>language.id</code> to the filename stem. Use extensions without dots, or exact <code>filenames</code> for files like <code>Dockerfile</code>. Set the grammar’s exported <code>symbol</code>, comment template and indent width.</li>
        <li><strong>Verify the source.</strong> Check the grammar and query licenses at the pinned revisions. Replace the Elm copyright notice in <code>[provenance]</code> with the upstream notices for your language.</li>
        <li><strong>Write a sample.</strong> Set <code>validation.sample</code> to a path inside the pack and <code>validation.source</code> to the file contents. Include a comment, a string and a declaration. The generator uses the source to create the example.</li>
        <li><strong>Check what gets colored.</strong> A query assigns labels called captures to syntax nodes. For example, <code>(line_comment) @comment.elm</code> marks a comment. Use <code>comment.elm</code> without the <code>@</code> in the TOML. List the labels the query must define in <code>minimum_capture_scopes</code> and those the sample must exercise in <code>required_captures</code>. Use <code>capture_assertions</code> to check specific words.</li>
      </ol>
      <p>Repeat the build and local test with your ID and sample path. Put custom rules in <code>queries/highlights.scm</code> inside your pack. Sync preserves those rules and rewrites <code>queries/arborium-highlights.scm</code> from upstream.</p>
      <p>If the inventory lacks a grammar, follow the <a href={`${repository}/blob/main/CONTRIBUTING.md#standalone-sources-and-companion-grammars`}>standalone source guide</a>. Pin a revision and archive digest, review the license and provide a complete highlighting query. An entry marked ineligible needs review of its listed blockers.</p>
    </section>

    <section>
      <h2 id="add-a-server">Add an optional server</h2>
      <p>For completion, hover and navigation, add an <code>[lsp]</code> table to the source TOML and run sync again. Here is the pattern from the <a href={`${repository}/blob/main/arborium/languages/go.toml`}>Go pack</a>.</p>
      <CodeBlock language="toml">{`[lsp]
command = "gopls"
root_markers = ["go.work", "go.mod", ".git"]
purpose = "Hover, completion, navigation and diagnostics for Go"`}</CodeBlock>
      <p>Use your server’s command and any required <code>args</code>. Choose project files for <code>root_markers</code>. Install the server separately on <code>PATH</code>, reopen a file in a real project and try <kbd>K</kbd> for hover and <kbd>gd</kbd> for definition. See <Link href="/docs/languages">Language tools</Link> for more checks.</p>
    </section>

    <section>
      <h2 id="contribute">Contribute a pack</h2>
      <p>Add the new pack to the repository README and update the expected inventory and capabilities in <code>scripts/tests/test_arborium.py</code> and <code>scripts/tests/test_indentation.py</code>. Keep the compiled library out of Git. Run the <a href={`${repository}/blob/main/CONTRIBUTING.md`}>contribution checks</a> and describe the colors and tools you tested in Red. Maintainers publish each pack separately after review.</p>
    </section>
  </>;
}
