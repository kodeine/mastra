# @mastra/bead

Bead cloud sandbox provider for Mastra workspaces. It uses Mastra's E2B
workspace implementation with bead's E2B-compatible API.

## Installation

```bash
npm install @mastra/bead
```

## Usage

```typescript
import { Agent } from '@mastra/core/agent';
import { Workspace } from '@mastra/core/workspace';
import { BeadSandbox } from '@mastra/bead';

const workspace = new Workspace({
  sandbox: new BeadSandbox({
    template: 'base',
    timeout: 60_000,
  }),
});

const agent = new Agent({
  name: 'my-agent',
  model: 'anthropic/claude-opus-4-5',
  workspace,
});
```

Set `BEAD_API_KEY` in the environment, or pass `apiKey` to `BeadSandbox`.

For Mastra Factory sessions, use `BeadFactorySandbox` with an existing bead
template such as `base`. Bead does not expose the E2B template builder.

## Documentation

- [Bead integration guide](https://mastra.ai/integrations/sandboxes/bead)
- [Workspace documentation](https://mastra.ai/docs/mastra-platform/workspaces)
