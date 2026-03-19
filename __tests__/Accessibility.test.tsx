import { render } from '@testing-library/react'
import { axe } from 'vitest-axe'
import Page from '../app/page'
import { describe, it, expect, vi } from 'vitest'

// ... existing mocks ...

// Mock matches
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(), // Deprecated
      removeListener: vi.fn(), // Deprecated
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })

  // Mock crypto
  if (!window.crypto) {
    (window as any).crypto = {
      getRandomValues: (arr: Uint32Array) => {
        for (let i = 0; i < arr.length; i++) {
          arr[i] = Math.floor(Math.random() * 0xffffffff)
        }
        return arr
      },
    }
  }
}

// Mock canvas getContext
if (typeof HTMLCanvasElement !== 'undefined') {
  HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
    clearRect: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    rotate: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    fillText: vi.fn(),
  })) as any
}

describe('Accessibility', () => {
  it('should have no accessibility violations on the main page', async () => {
    const { container } = render(<Page />)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })
})
