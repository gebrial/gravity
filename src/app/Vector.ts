export default class Vector {
  public x: number
  public y: number
  public z: number

  constructor(x = 0, y = 0, z = 0) {
    this.x = x
    this.y = y
    this.z = z
  }

  public copy(): Vector {
    return new Vector(this.x, this.y, this.z)
  }

  public set(v: Vector): this
  public set(x?: number, y?: number, z?: number): this
  public set(x: Vector | number = 0, y = 0, z = 0): this {
    if (x instanceof Vector) {
      this.x = x.x
      this.y = x.y
      this.z = x.z
      return this
    }
    this.x = x
    this.y = y
    this.z = z
    return this
  }

  public add(v: Vector): this
  public add(x: number, y?: number, z?: number): this
  public add(x: Vector | number, y = 0, z = 0): this {
    if (x instanceof Vector) {
      this.x += x.x
      this.y += x.y
      this.z += x.z
      return this
    }
    this.x += x
    this.y += y
    this.z += z
    return this
  }

  public sub(v: Vector): this
  public sub(x: number, y?: number, z?: number): this
  public sub(x: Vector | number, y = 0, z = 0): this {
    if (x instanceof Vector) {
      this.x -= x.x
      this.y -= x.y
      this.z -= x.z
      return this
    }
    this.x -= x
    this.y -= y
    this.z -= z
    return this
  }

  public mult(n: number): this
  public mult(v: Vector): this
  public mult(n: number | Vector): this {
    if (typeof n === "number") {
      this.x *= n
      this.y *= n
      this.z *= n
      return this
    }
    this.x *= n.x
    this.y *= n.y
    this.z *= n.z
    return this
  }

  public div(n: number): this
  public div(v: Vector): this
  public div(n: number | Vector): this {
    if (typeof n === "number") {
      if (n === 0) {
        return this
      }
      this.x /= n
      this.y /= n
      this.z /= n
      return this
    }
    if (n.x === 0 || n.y === 0 || n.z === 0) {
      return this
    }
    this.x /= n.x
    this.y /= n.y
    this.z /= n.z
    return this
  }

  public magSq(): number {
    return this.x * this.x + this.y * this.y + this.z * this.z
  }

  public mag(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z)
  }

  public distSq(v: Vector): number {
    const dx = this.x - v.x
    const dy = this.y - v.y
    const dz = this.z - v.z
    return dx * dx + dy * dy + dz * dz
  }

  public dist(v: Vector): number {
    return Math.sqrt(this.distSq(v))
  }

  public dot(v: Vector): number {
    return this.x * v.x + this.y * v.y + this.z * v.z
  }

  public cross(v: Vector): Vector {
    return new Vector(
      this.y * v.z - this.z * v.y,
      this.z * v.x - this.x * v.z,
      this.x * v.y - this.y * v.x,
    )
  }

  public normalize(): this {
    const len = this.mag()
    if (len !== 0) {
      this.mult(1 / len)
    }
    return this
  }

  public setMag(len: number): this {
    return this.normalize().mult(len)
  }

  public equals(v: Vector): boolean {
    return this.x === v.x && this.y === v.y && this.z === v.z
  }

  public toString(): string {
    return `Vector(${this.x}, ${this.y}, ${this.z})`
  }

  public static add(v1: Vector, v2: Vector, target?: Vector): Vector {
    if (target) {
      return target.set(v1.x + v2.x, v1.y + v2.y, v1.z + v2.z)
    }
    return new Vector(v1.x + v2.x, v1.y + v2.y, v1.z + v2.z)
  }

  public static sub(v1: Vector, v2: Vector, target?: Vector): Vector {
    if (target) {
      return target.set(v1.x - v2.x, v1.y - v2.y, v1.z - v2.z)
    }
    return new Vector(v1.x - v2.x, v1.y - v2.y, v1.z - v2.z)
  }

  public static mult(v: Vector, n: number | Vector, target?: Vector): Vector {
    const result = target ? target.set(v) : v.copy()
    return typeof n === "number" ? result.mult(n) : result.mult(n)
  }

  public static div(v: Vector, n: number | Vector, target?: Vector): Vector {
    const result = target ? target.set(v) : v.copy()
    return typeof n === "number" ? result.div(n) : result.div(n)
  }

  public static distSq(v1: Vector, v2: Vector): number {
    return v1.distSq(v2)
  }

  public static dist(v1: Vector, v2: Vector): number {
    return v1.dist(v2)
  }

  public static dot(v1: Vector, v2: Vector): number {
    return v1.dot(v2)
  }

  public static cross(v1: Vector, v2: Vector): Vector {
    return v1.cross(v2)
  }
}
