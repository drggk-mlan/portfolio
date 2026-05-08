import { renderHook } from '@testing-library/react'
import { useScrollAnimation } from './useScrollAnimation'

describe('useScrollAnimation', () => {
  it('returns a ref and initial isVisible as false', () => {
    const { result } = renderHook(() => useScrollAnimation())
    const [ref, isVisible] = result.current

    expect(ref).toEqual({ current: null })
    expect(isVisible).toBe(false)
  })

  it('accepts custom options', () => {
    const { result } = renderHook(() =>
      useScrollAnimation({ threshold: 0.5 })
    )
    const [, isVisible] = result.current
    expect(isVisible).toBe(false)
  })
})
