import type { PublicSchema } from '@mastra/core/schema';
import { FactorySandbox } from '@mastra/core/workspace';
import type { FactorySandboxContext } from '@mastra/core/workspace';

import { BeadSandbox } from './sandbox';
import type { BeadSandboxOptions } from './sandbox';

export type BeadFactorySandboxSettings = Record<string, unknown>;

export interface BeadFactorySandboxOptions
  extends Omit<BeadSandboxOptions, 'id' | 'sandboxId' | 'template' | 'env'> {
  /** Bead API key. Falls back to BEAD_API_KEY. */
  apiKey?: string;
  /** Existing bead template used for every factory session. */
  template?: string;
  /** Runtime environment, optionally resolved per factory session. */
  env?: Record<string, string> | ((ctx: FactorySandboxContext) => Record<string, string>);
}

/**
 * Factory sandbox using an existing bead template.
 *
 * Bead does not expose E2B's template builder API, so repository setup runs in
 * each session instead of being advertised as a template/build capability.
 */
export class BeadFactorySandbox extends FactorySandbox<BeadFactorySandboxSettings> {
  readonly provider = 'bead';
  readonly settings: PublicSchema<BeadFactorySandboxSettings> = {
    type: 'object',
    properties: {},
    additionalProperties: false,
  };
  private readonly options: BeadFactorySandboxOptions;

  constructor(options: BeadFactorySandboxOptions = {}) {
    super();
    this.options = options;
  }

  create(ctx: FactorySandboxContext, _settings: BeadFactorySandboxSettings): BeadSandbox {
    const { env, template, ...options } = this.options;
    return new BeadSandbox({
      ...options,
      template,
      id: ctx.sessionId,
      ...(ctx.sandboxId !== undefined && { sandboxId: ctx.sandboxId }),
      ...(ctx.reattach !== undefined && { reattach: ctx.reattach }),
      ...(ctx.workingDirectory !== undefined && { workingDirectory: ctx.workingDirectory }),
      ...(env !== undefined && { env: typeof env === 'function' ? env(ctx) : env }),
    });
  }
}
