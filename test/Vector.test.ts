import Vector from "../src/app/Vector"

describe('Vector', () => {
  it('initializes with default and explicit coordinates', () => {
    const v0 = new Vector()
    expect(v0.x).toBe(0)
    expect(v0.y).toBe(0)
    expect(v0.z).toBe(0)

    const v2 = new Vector(3, 4)
    expect(v2.x).toBe(3)
    expect(v2.y).toBe(4)
    expect(v2.z).toBe(0)

    const v3 = new Vector(1, -2, 3.5)
    expect(v3.x).toBe(1)
    expect(v3.y).toBe(-2)
    expect(v3.z).toBe(3.5)
  })

  it('copies without aliasing', () => {
    const original = new Vector(1, 2, 3)
    const cloned = original.copy()
    expect(cloned).toEqual(original)
    expect(cloned).not.toBe(original)

    cloned.set(9, 8, 7)
    expect(original).toEqual(new Vector(1, 2, 3))
  })

  it('sets coordinates from numbers or another Vector and supports chaining', () => {
    const v = new Vector(1, 2, 3)
    expect(v.set(4, 5, 6)).toBe(v)
    expect(v).toEqual(new Vector(4, 5, 6))

    v.set(new Vector(-1, 0, 2))
    expect(v).toEqual(new Vector(-1, 0, 2))

    v.set()
    expect(v).toEqual(new Vector(0, 0, 0))
  })

  it('adds and subtracts in place and via static helpers', () => {
    const a = new Vector(1, 2, 3)
    const b = new Vector(4, -1, 2)

    expect(Vector.add(a, b)).toEqual(new Vector(5, 1, 5))
    expect(Vector.sub(a, b)).toEqual(new Vector(-3, 3, 1))
    expect(a).toEqual(new Vector(1, 2, 3))

    const target = new Vector()
    expect(Vector.sub(b, a, target)).toBe(target)
    expect(target).toEqual(new Vector(3, -3, -1))

    expect(a.add(b)).toBe(a)
    expect(a).toEqual(new Vector(5, 1, 5))

    expect(a.add(1, 2, 3)).toBe(a)
    expect(a).toEqual(new Vector(6, 3, 8))

    expect(a.sub(b)).toBe(a)
    expect(a).toEqual(new Vector(2, 4, 6))

    expect(a.sub(1, 2, 3)).toBe(a)
    expect(a).toEqual(new Vector(1, 2, 3))
  })

  it('multiplies by scalar and component-wise Vector', () => {
    const v = new Vector(2, -3, 4)
    expect(v.mult(2.5)).toBe(v)
    expect(v).toEqual(new Vector(5, -7.5, 10))

    expect(v.mult(new Vector(2, -2, 0.5))).toBe(v)
    expect(v).toEqual(new Vector(10, 15, 5))

    const scaled = Vector.mult(v, 0.1)
    expect(scaled.x).toBeCloseTo(1)
    expect(scaled.y).toBeCloseTo(1.5)
    expect(scaled.z).toBeCloseTo(0.5)
    expect(v).toEqual(new Vector(10, 15, 5))
  })

  it('divides by scalar and component-wise Vector and guards against division by zero', () => {
    const v = new Vector(10, -20, 30)
    expect(v.div(10)).toBe(v)
    expect(v).toEqual(new Vector(1, -2, 3))

    expect(v.div(0)).toBe(v)
    expect(v).toEqual(new Vector(1, -2, 3))

    expect(v.div(new Vector(0.5, -2, 3))).toBe(v)
    expect(v).toEqual(new Vector(2, 1, 1))

    expect(v.div(new Vector(1, 0, 1))).toBe(v)
    expect(v).toEqual(new Vector(2, 1, 1))
  })

  it('computes magnitude, distance, dot, and non-mutating cross products', () => {
    const v = new Vector(2, 3, 6)
    expect(v.magSq()).toBe(49)
    expect(v.mag()).toBe(7)

    const a = new Vector(1, 2, 3)
    const b = new Vector(4, 6, 3)
    expect(a.distSq(b)).toBe(25)
    expect(a.dist(b)).toBe(5)
    expect(Vector.dist(a, b)).toBe(5)
    expect(a).toEqual(new Vector(1, 2, 3))
    expect(b).toEqual(new Vector(4, 6, 3))

    expect(a.dot(b)).toBe(1 * 4 + 2 * 6 + 3 * 3)
    expect(Vector.dot(a, b)).toBe(25)

    const xAxis = new Vector(1, 0, 0)
    const yAxis = new Vector(0, 1, 0)
    const zAxis = xAxis.cross(yAxis)
    expect(zAxis).toEqual(new Vector(0, 0, 1))
    expect(xAxis).toEqual(new Vector(1, 0, 0))
    expect(Vector.cross(yAxis, xAxis)).toEqual(new Vector(0, 0, -1))
  })

  it('normalizes and sets magnitude safely including zero vectors', () => {
    const v = new Vector(0, 3, 4)
    expect(v.normalize()).toBe(v)
    expect(v.x).toBeCloseTo(0)
    expect(v.y).toBeCloseTo(0.6)
    expect(v.z).toBeCloseTo(0.8)
    expect(v.mag()).toBeCloseTo(1)

    expect(v.setMag(10)).toBe(v)
    expect(v.y).toBeCloseTo(6)
    expect(v.z).toBeCloseTo(8)

    const zero = new Vector(0, 0, 0)
    zero.normalize()
    expect(zero).toEqual(new Vector(0, 0, 0))
    zero.setMag(5)
    expect(zero).toEqual(new Vector(0, 0, 0))
  })

  it('supports equality comparison and string formatting', () => {
    expect(new Vector(1, 2, 3).equals(new Vector(1, 2, 3))).toBe(true)
    expect(new Vector(1, 2, 3).equals(new Vector(1, 2, 4))).toBe(false)
    expect(new Vector(1, 2, 3).toString()).toBe('Vector(1, 2, 3)')
  })
})
