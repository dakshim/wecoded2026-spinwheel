import { render, screen } from '@testing-library/react'
import AvatarBackground from '../app/components/AvatarBackground'
import { describe, it, expect } from 'vitest'

describe('AvatarBackground', () => {
  it('renders correctly', () => {
    render(<AvatarBackground />)
    const background = document.querySelector('[aria-hidden="true"]')
    expect(background).toBeInTheDocument()
  })

  it('has scrolling rows', () => {
    render(<AvatarBackground />)
    const rows = document.querySelectorAll('.animate-scroll-left, .animate-scroll-right')
    expect(rows.length).toBeGreaterThan(0)
  })
})
