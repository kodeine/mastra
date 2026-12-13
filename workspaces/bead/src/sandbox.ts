import type { SandboxCloneOptions } from '@mastra/core/workspace';
import { E2BSandbox } from '@mastra/e2b';
import type { E2BSandboxOptions } from '@mastra/e2b';

const BEAD_DOMAIN = 'bead.run';
const BEAD_API_URL = 'https://api.bead.run';

export interface BeadSandboxOptions extends Omit<E2BSandboxOptions, 'domain' | 'apiUrl' | 'accessToken' | 'template'> {
  /** Bead API key. Falls back to BEAD_API_KEY, never E2B_API_KEY. */
  apiKey?: string;
  /** Existing bead template ID. Defaults to base. */
  template?: string;
}

/**
 * E2B-compatible sandbox backed by bead.
 *
 * The provider keeps the E2B workspace behavior while selecting bead's public
 * endpoint and credential environment variable by default.
 */
export class BeadSandbox extends E2BSandbox {
  override readonly name = 'BeadSandbox';
  override readonly provider = 'bead';
  private readonly constructorOptions: BeadSandboxOptions;

  constructor(options: BeadSandboxOptions = {}) {
    const apiKey = options.apiKey ?? process.env.BEAD_API_KEY;
    if (!apiKey?.trim()) {
      throw new Error('Set BEAD_API_KEY or pass apiKey to BeadSandbox.');
    }
    if (process.env.E2B_SANDBOX_URL || process.env.E2B_DEBUG?.toLowerCase() === 'true') {
      throw new Error('Unset E2B_SANDBOX_URL and disable E2B_DEBUG before connecting to bead.');
    }
    const template = options.template ?? 'base';
    super({
      ...options,
      template,
      domain: BEAD_DOMAIN,
      apiUrl: BEAD_API_URL,
      apiKey,
    });
    this.constructorOptions = { ...options, template, apiKey };
  }

  override clone(options: SandboxCloneOptions = {}): BeadSandbox {
    const { id: _id, sandboxId: _sandboxId, ...base } = this.constructorOptions;
    return new BeadSandbox({
      ...base,
      ...(options.id !== undefined && { id: options.id }),
      ...(options.sandboxId !== undefined && { sandboxId: options.sandboxId }),
      ...(options.env !== undefined && { env: options.env }),
      ...(options.idleTimeoutMinutes !== undefined && { timeout: options.idleTimeoutMinutes * 60_000 }),
    });
  }
}
