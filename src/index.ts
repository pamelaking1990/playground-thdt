/** playground-thdt */

export interface Options {
  verbose?: boolean;
  maxRetries?: number;
}

const DEFAULTS: Required<Options> = { verbose: false, maxRetries: 3 };

export function withDefaults(opts: Options = {}): Required<Options> {
  return { ...DEFAULTS, ...opts };
}

export function format(value: unknown): string {
  if (typeof value === 'string') return value;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

export function main(args: string[]): number {
  const opts = withDefaults({ verbose: args.includes('-v') });
  if (opts.verbose) console.error('running playground-thdt');
  console.log(format(args.filter(a => a !== '-v')));
  return 0;
}
