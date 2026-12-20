import { describe, it, expect } from 'vitest';
import { generateCompletionScript } from '../src/completion';

describe('completion scripts', () => {
  it('suggests --domain in bash completion', () => {
    const script = generateCompletionScript('bash');
    expect(script).toContain('--domain');
  });

  it('suggests --domain in zsh completion', () => {
    const script = generateCompletionScript('zsh');
    expect(script).toContain('--domain');
  });

  it('suggests domain in fish completion', () => {
    const script = generateCompletionScript('fish');
    expect(script).toContain('-l "domain"');
  });
});
