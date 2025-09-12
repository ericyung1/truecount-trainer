import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { DiscardTray } from '../../src/components/ui/DiscardTray'

// Mock for SVG rendering in tests
Object.defineProperty(window, 'SVGElement', {
  writable: true,
  value: class MockSVGElement {}
})

describe('DiscardTray', () => {
  it('renders without crashing', () => {
    const { container } = render(
      <DiscardTray totalDecks={6} decksDiscarded={2.5} />
    )
    
    const svg = container.querySelector('svg')
    expect(svg).toBeTruthy()
  })

  it('displays correct deck information when showLabel is true', () => {
    const { container } = render(
      <DiscardTray totalDecks={6} decksDiscarded={3.25} showLabel={true} />
    )
    
    const text = container.textContent
    expect(text).toContain('3.25 / 6 decks')
  })

  it('hides deck information by default', () => {
    const { container } = render(
      <DiscardTray totalDecks={6} decksDiscarded={3.25} />
    )
    
    const text = container.textContent
    expect(text).not.toContain('3.25 / 6 decks')
  })

  it('handles zero discarded decks with label', () => {
    const { container } = render(
      <DiscardTray totalDecks={6} decksDiscarded={0} showLabel={true} />
    )
    
    const text = container.textContent
    expect(text).toContain('0.00 / 6 decks')
  })

  it('handles maximum discarded decks with label', () => {
    const { container } = render(
      <DiscardTray totalDecks={6} decksDiscarded={5.75} showLabel={true} />
    )
    
    const text = container.textContent
    expect(text).toContain('5.75 / 6 decks')
  })

  it('applies custom className', () => {
    const { container } = render(
      <DiscardTray 
        totalDecks={6} 
        decksDiscarded={2} 
        className="custom-class" 
      />
    )
    
    const wrapper = container.firstChild as HTMLElement
    expect(wrapper.className).toContain('custom-class')
  })

  it('handles fractional deck values correctly', () => {
    const { container } = render(
      <DiscardTray totalDecks={6} decksDiscarded={2.25} showLabel={true} />
    )
    
    // Should render without errors and show correct label
    const svg = container.querySelector('svg')
    expect(svg).toBeTruthy()
    
    const text = container.textContent
    expect(text).toContain('2.25')
  })
})
