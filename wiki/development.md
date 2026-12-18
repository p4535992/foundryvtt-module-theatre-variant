# Developing Theatre Inserts

## Local setup

Use Node.js from `.nvmrc` and the npm version in the `packageManager` field of `package.json`. Run `npm ci` in the repository root. To link the build to Foundry, create `foundryconfig.json` with the path to your Foundry data directory.

```json
{
    "dataPath": "~/.local/share/FoundryVTT/"
}
```

For a manual installation, skip the configuration file and copy the contents of `dist` into the module’s folder under Foundry’s `modules` directory after building.

## Build and package

- `npm run build` builds the code, copies the required assets into `dist` and sets up the link when configured.
- `npm run build:watch` rebuilds the module when source files change.
- `npm run clean` clears the contents of `dist` and keeps the installation link.
- `npm run prettier-format` formats the source using the [Prettier configuration](../.prettierrc.json).
- `npm run package` archives the previous build’s `dist` contents in a ZIP file for manual installation or release.

## README guidelines

Write the [README](../README.md) for GMs and players. Keep installation, configuration, examples, compatibility, support and credits there. When updating the project or importing template changes, keep the source layout, internal implementation, build commands, checks and release instructions in this guide. Record release history in [CHANGELOG.md](../CHANGELOG.md).
