# Journey Builder React Coding Challenge

A React + TypeScript implementation of the Journey Builder prefill editor challenge.

The app loads an action blueprint graph, renders the journey as a directed graph, and lets users configure prefill mappings for each form field from available upstream and global data sources.

## Tech Stack

- React 18
- TypeScript
- Vite
- React Flow (`@xyflow/react`)
- Lucide React icons

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173/
```

If that port is already in use, Vite will choose the next available port.

## Mock Server

The app attempts to fetch the challenge graph from:

```text
http://localhost:3000/api/v1/1/actions/blueprints/bp_01jk766tckfwx84xjcxazggzyc/graph
```

If the mock server is not running, the app falls back to bundled mock graph data in:

```text
src/data/mockGraph.ts
```

This keeps the UI reviewable without needing the external server, while still supporting the expected API path when it is available.

## Available Scripts

```bash
npm run dev
```

Starts the Vite development server.

```bash
npm run build
```

Runs TypeScript checks and creates a production build.

```bash
npm run preview
```

Serves the production build locally.

## Features

- Displays the form journey as a directed graph.
- Supports selecting a form node to view its fillable fields.
- Shows configured and unconfigured prefill fields.
- Lets users choose a prefill source in a searchable modal.
- Supports direct dependency form fields.
- Supports transitive dependency form fields.
- Supports global data sources.
- Supports clearing an existing prefill mapping.
- Uses a pluggable data-source registry so future source types can be added without rewriting the UI.

## Project Structure

```text
src/
  App.tsx                    Main application state and layout
  components/
    FormNode.tsx             Custom React Flow node
    PrefillPanel.tsx         Field list and mapping controls
    PrefillModal.tsx         Searchable source picker
  data/
    mockGraph.ts             Bundled fallback graph data
  lib/
    api.ts                   Graph fetch logic with fallback
    graph.ts                 Form-field and dependency traversal helpers
    prefillSources.ts        Pluggable prefill source registry
  types.ts                   Shared TypeScript types
  styles.css                 App styling
```

## Prefill Source Design

Prefill sources are defined in `src/lib/prefillSources.ts`.

Each source implements:

```ts
type PrefillDataSource = {
  id: string;
  label: string;
  getOptions(context: PrefillSourceContext): PrefillOption[];
};
```

This keeps data-source logic separate from presentation. Adding a new source, such as user profile data or organization metadata, only requires adding another entry to the `prefillSources` array.

## Build Verification

The app has been verified with:

```bash
npm run build
```
