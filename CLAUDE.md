# This project uses @sygnal/nextra-docs-engine

Shared components, breadcrumb, styling, and MDX wiring come from the engine
at `../nextra-docs-engine/` (installed as a `file:` dep).

**Do not recreate engine components locally.** The engine owns: Callout,
DataTable, Embed, PageBreadcrumb, Video, YouTube, styleguide-demos, and the
breadcrumb/sidebar CSS.

For everything engine-related — adding pages, sidebar grouping, hard rules,
troubleshooting — load the **`nextra-docs` skill** at
`.claude/skills/nextra-docs/SKILL.md`. It's the authoritative editing
protocol and auto-loads on MDX/config edits.

# Nextra reference 

Important, the nextra monorepo is available locally here-

d:\Projects\Docs\Nextra

And the docs example is at- 

d:\Projects\Docs\Nextra\examples\docs 


# Images

Place in /public

## How to Use Images in MDX

Once your images are in the public folder, you have two options:

Option 1: Simple Markdown Syntax (Recommended)

```
![Alt text](/image.png)
```

This works because Nextra has staticImage: true enabled by default, which automatically optimizes images using Next.js Image.

Option 2: Next.js Image Component (More Control)

import Image from 'next/image'

```
<Image src="/image.png" alt="Description" width={500} height={500} /> 
```

