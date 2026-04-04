// =============================================================================
// Vec2 — Two-dimensional vector interface and arithmetic helpers
// =============================================================================

/** Immutable two-dimensional vector. */
export interface Vec2 {
  x: number;
  y: number;
}

/** Returns the component-wise sum of `a` and `b`. */
export function vec2Add(a: Vec2, b: Vec2): Vec2 {
  return { x: a.x + b.x, y: a.y + b.y };
}

/** Returns `a` minus `b` component-wise. */
export function vec2Sub(a: Vec2, b: Vec2): Vec2 {
  return { x: a.x - b.x, y: a.y - b.y };
}

/** Returns `v` scaled by scalar `s`. */
export function vec2Scale(v: Vec2, s: number): Vec2 {
  return { x: v.x * s, y: v.y * s };
}

/** Returns the dot product of `a` and `b`. */
export function vec2Dot(a: Vec2, b: Vec2): number {
  return a.x * b.x + a.y * b.y;
}

/** Returns the Euclidean length (magnitude) of `v`. */
export function vec2Length(v: Vec2): number {
  return Math.sqrt(v.x * v.x + v.y * v.y);
}

/**
 * Returns a unit vector in the direction of `v`.
 * Returns `{ x: 0, y: 0 }` if `v` is the zero vector.
 */
export function vec2Normalize(v: Vec2): Vec2 {
  const len = vec2Length(v);
  if (len === 0) return { x: 0, y: 0 };
  return { x: v.x / len, y: v.y / len };
}

/** Returns the Euclidean distance between points `a` and `b`. */
export function vec2Distance(a: Vec2, b: Vec2): number {
  return vec2Length(vec2Sub(b, a));
}

// =============================================================================
// Velocity-Verlet integration
// =============================================================================

/**
 * Advances position and velocity by one time step `dt` using the
 * velocity-Verlet algorithm (assumes constant acceleration during the step).
 *
 * @param pos - Current position.
 * @param vel - Current velocity.
 * @param acc - Current acceleration (treated as constant for this step).
 * @param dt  - Time-step size.
 * @returns Updated `{ pos, vel }`.
 */
export function velocityVerletStep(
  pos: Vec2,
  vel: Vec2,
  acc: Vec2,
  dt: number,
): { pos: Vec2; vel: Vec2 } {
  // x(t+dt) = x(t) + v(t)*dt + 0.5*a*dt^2
  const newPos: Vec2 = {
    x: pos.x + vel.x * dt + 0.5 * acc.x * dt * dt,
    y: pos.y + vel.y * dt + 0.5 * acc.y * dt * dt,
  };
  // v(t+dt) = v(t) + a*dt  (constant-acc approximation)
  const newVel: Vec2 = {
    x: vel.x + acc.x * dt,
    y: vel.y + acc.y * dt,
  };
  return { pos: newPos, vel: newVel };
}

// =============================================================================
// Runge-Kutta 4 generic integrator
// =============================================================================

/**
 * Advances an ODE state vector by one step using the classic fourth-order
 * Runge-Kutta (RK4) method.
 *
 * Suitable for any system that can be written as  ds/dt = deriv(s, t),
 * including the pendulum ODE and simple harmonic oscillators.
 *
 * @param state - Current state vector.
 * @param t     - Current time.
 * @param dt    - Time-step size.
 * @param deriv - Function returning the derivative of the state vector.
 * @returns New state vector after one RK4 step.
 */
export function rungeKutta4(
  state: number[],
  t: number,
  dt: number,
  deriv: (s: number[], t: number) => number[],
): number[] {
  const n = state.length;

  const k1 = deriv(state, t);

  const s2 = state.map((v, i) => v + 0.5 * dt * k1[i]);
  const k2 = deriv(s2, t + 0.5 * dt);

  const s3 = state.map((v, i) => v + 0.5 * dt * k2[i]);
  const k3 = deriv(s3, t + 0.5 * dt);

  const s4 = state.map((v, i) => v + dt * k3[i]);
  const k4 = deriv(s4, t + dt);

  const newState = new Array<number>(n);
  for (let i = 0; i < n; i++) {
    newState[i] = state[i] + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  }
  return newState;
}

// =============================================================================
// Gravitational acceleration
// =============================================================================

/** Newton's gravitational constant (SI units). Callers may supply a scaled value. */
const G_DEFAULT = 6.674e-11;

/**
 * Returns the gravitational acceleration experienced by `body` due to a point
 * mass `sourceMass` located at `source`.
 *
 * The returned vector points **from `body` toward `source`**.
 *
 * a = G * M / r² * r̂   where r̂ points from body to source.
 *
 * Returns the zero vector if `body` and `source` are coincident.
 *
 * @param body       - Position of the body experiencing the acceleration.
 * @param source     - Position of the attracting mass.
 * @param sourceMass - Mass of the attracting body (kg or simulation units).
 * @param G          - Gravitational constant (defaults to 6.674e-11).
 */
export function gravitationalAcceleration(
  body: Vec2,
  source: Vec2,
  sourceMass: number,
  G: number = G_DEFAULT,
): Vec2 {
  const diff = vec2Sub(source, body); // vector pointing from body → source
  const distSq = diff.x * diff.x + diff.y * diff.y;
  if (distSq === 0) return { x: 0, y: 0 };
  const magnitude = (G * sourceMass) / distSq;
  const direction = vec2Normalize(diff);
  return vec2Scale(direction, magnitude);
}
