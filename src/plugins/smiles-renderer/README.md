# SMILES Renderer

Renders Obsidian Chem code blocks such as:

```smiles
OS(=O)O
```

The garden keeps the original SMILES text in the Markdown source and draws
each non-empty line as a structure using SmilesDrawer in the published page.
The plugin is installed as a site plugin, so its implementation and enablement
are kept in the garden repository rather than in template-managed files.
It loads the MIT-licensed SmilesDrawer 2.2.1 browser build from unpkg.
