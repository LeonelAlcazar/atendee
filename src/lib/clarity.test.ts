import { afterEach, expect, it, vi } from 'vitest';
import { updateClarityConsent } from './clarity';

afterEach(() => vi.unstubAllGlobals());

it('waits for consent, loads once and restarts after withdrawal', () => {
  const appendChild = vi.fn();
  vi.stubGlobal('window', {});
  vi.stubGlobal('document', { createElement: () => ({}), head: { appendChild } });

  updateClarityConsent(false);
  expect(appendChild).not.toHaveBeenCalled();
  updateClarityConsent(true);
  updateClarityConsent(true);
  expect(appendChild).toHaveBeenCalledTimes(1);
  expect(appendChild).toHaveBeenCalledWith({
    async: true,
    src: 'https://www.clarity.ms/tag/zup5fxgebd',
  });

  const clarity = vi.fn();
  window.clarity = clarity;
  updateClarityConsent(false);
  expect(clarity).toHaveBeenCalledWith('consentv2', {
    analytics_Storage: 'denied',
    ad_Storage: 'denied',
  });
  expect(clarity).toHaveBeenLastCalledWith('stop');
  updateClarityConsent(true);
  expect(appendChild).toHaveBeenCalledTimes(2);
});
