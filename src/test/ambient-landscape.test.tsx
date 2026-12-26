import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AmbientLandscape } from '@/components/expedition/ambient-landscape';

function setup(reduced: boolean) {
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: reduced, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
  vi.stubGlobal('IntersectionObserver', class { observe() {} disconnect() {} });
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function (this: HTMLMediaElement) { this.dispatchEvent(new Event('play')); return Promise.resolve(); });
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (this: HTMLMediaElement) { this.dispatchEvent(new Event('pause')); });
  render(<AmbientLandscape videoUrl="/test-landscape.mp4"/>);
}
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
describe('Quiet landscape playback', () => {
  it('starts muted and looping, and stops when the visitor pauses it', async () => {
    setup(false);
    const element=screen.getByTestId('ambient-landscape');
    expect(element.getAttribute('src')).toBe('/test-landscape.mp4');
    expect(element).toHaveAttribute('loop');
    expect(element).toHaveAttribute('playsinline');
    fireEvent.click(screen.getByRole('button', { name: 'Pausar paisagem' }));
    expect(screen.getByRole('button', { name: 'Reproduzir paisagem' })).toBeVisible();
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
  });
  it('does not fetch or play automatically with reduced motion, but allows an explicit start', async () => {
    setup(true);
    expect(screen.getByTestId('ambient-landscape')).not.toHaveAttribute('src');
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Reproduzir paisagem' })); });
    expect(screen.getByTestId('ambient-landscape')).toHaveAttribute('src', '/test-landscape.mp4');
    expect(screen.getByRole('button', { name: 'Pausar paisagem' })).toBeVisible();
  });
});
