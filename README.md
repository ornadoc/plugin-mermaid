<p><a href="https://ornadoc.com"><img src="https://ornadoc.com/logo.svg" alt="Ornadoc" height="40"></a></p>

# mermaid

An [Ornadoc](https://ornadoc.com) plugin that draws [Mermaid](https://mermaid.js.org) diagrams from ```` ```mermaid ```` fences: flowchart, sequence, class, state, ER, Gantt, pie, mindmap, timeline and more. It works offline and in PDFs.

````markdown
```mermaid title:"Checkout"
flowchart LR
  Cart --> Pay --> Done
```
````

## Installation

You need the `orna` CLI, see [installing Ornadoc](https://github.com/ornadoc/ornadoc#install). Then:

```sh
orna plugin add https://github.com/ornadoc/plugin-mermaid   # or a local folder: orna plugin add ./plugin-mermaid
orna plugin list                                    # mermaid should be listed
```

`orna plugin add` copies the plugin into your plugins folder:

| System | Folder |
|--------|--------|
| Linux | `~/.config/orna/plugins/mermaid` |
| macOS | `~/Library/Application Support/orna/plugins/mermaid` |
| Windows | `%AppData%\orna\plugins\mermaid` |

Set `ORNA_PLUGINS=/path/to/folder` to use another folder, for example one in your project so CI uses the same plugins. Update with `orna plugin update mermaid`, remove with `orna plugin remove mermaid`.

Without the plugin, a ```` ```mermaid ```` fence shows as a plain code block.

## Usage

Write any [Mermaid diagram](https://mermaid.js.org/intro/) in a ```` ```mermaid ```` fence:

````markdown
```mermaid
sequenceDiagram
  Browser->>API: POST /orders
  API-->>Browser: 201 Created
```
````

The fence takes one option:

| Option | Meaning |
|--------|---------|
| `title` | A bold title shown above the diagram |

Diagrams follow the page: they use Mermaid's dark theme on dark pages, scale to the page width, are not split across PDF pages, and fit inside slides.

## How it works

- **Bundled:** Mermaid 11.17.2 ships with the plugin, so no network is needed when you build or view a page.
- **Only where used:** the script (about 3.5 MB) is added only to pages that have a diagram. In a website and in `orna preview` it is a separate file the browser caches.
- **Safe by default:** diagrams run with `securityLevel: strict`, so diagram text cannot add HTML, scripts or click handlers.

## Documentation

- [mermaid plugin page](https://ornadoc.com/plugins/mermaid/)
- [All Ornadoc plugins](https://ornadoc.com/plugins/) and [how to write your own](https://ornadoc.com/plugins/#write-your-own)

## Security

Please report vulnerabilities privately through [GitHub's private vulnerability reporting](https://github.com/ornadoc/ornadoc/security/advisories/new), not in a public issue.

## License

MIT - see [LICENSE](LICENSE). Bundled Mermaid is MIT, see [mermaid.LICENSE](mermaid.LICENSE).
