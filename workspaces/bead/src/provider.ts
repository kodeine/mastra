import type { SandboxProvider } from '@mastra/core/editor';
import { BeadSandbox } from './sandbox';

interface BeadProviderConfig {
  template?: string;
  timeout?: number;
  env?: Record<string, string>;
  metadata?: Record<string, unknown>;
  apiKey?: string;
}

export const beadSandboxProvider: SandboxProvider<BeadProviderConfig> = {
  id: 'bead',
  name: 'Bead Sandbox',
  description: 'Cloud sandbox powered by bead',
  configSchema: {
    type: 'object',
    properties: {
      template: { type: 'string', description: 'Sandbox template ID' },
      timeout: { type: 'number', description: 'Execution timeout in milliseconds', default: 300000 },
      env: {
        type: 'object',
        description: 'Environment variables',
        additionalProperties: { type: 'string' },
      },
      metadata: {
        type: 'object',
        description: 'Custom metadata',
        additionalProperties: true,
      },
      apiKey: { type: 'string', description: 'Bead API key (falls back to BEAD_API_KEY)' },
    },
  },
  createSandbox: config => new BeadSandbox(config),
};
