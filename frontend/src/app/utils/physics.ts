// =============================================================================
// Vec2 — Two-dimensional vector interface and arithmetic helpers
// =============================================================================

/** A simple 2-D vector used throughout physics simulations and minigames. */
export interface Vec2 {
  x: number;
  y: number;
}

/** Returns the component-wise sum of two vectors: a + b. */
export function vec2Add(a: Vec2, b: Vec2): Vec2 {
  return { x: a.x + b.x, y: a.y + b.y };
}

/** Returns the component-wise difference of two vectors: a - b. */
export function vec2Sub(a: Vec2, b: Vec2): Vec2 {
  return { x: a.x - b.x, y: a.y - b.y };
}

/** Returns a vector scaled by a scalar factor: v * s. */
export function vec2Scale(v: Vec2, s: number): Vec2 {
  return { x: v.x * s, y: v.y * s };
}

/** Returns the dot product of two vectors: a · b. */
export function vec2Dot(a: Vec2, b: Vec2): number {
  return a.x * b.x + a.y * b.y;
}

/** Returns the Euclidean length (magnitude) of a vector. */
export function vec2Length(v: Vec2): number {
  return Math.sqrt(v.x * v.x + v.y * v.y);
}

/**
 * Returns a unit vector in the same direction as v.
 * Returns { x: 0, y: 0 } for the zero vector to avoid division by zero.
 */
export function vec2Normalize(v: Vec2): Vec2 {
  const len = vec2Length(v);
  if (len === 0) return { x: 0, y: 0 };
  return { x: v.x / len, y: v.y / len };
}

/** Returns the Euclidean distance between two points. */
export function vec2Distance(a: Vec2, b: Vec2): number {
  return vec2Length(vec2Sub(b, a));
}

// =============================================================================
// Velocity-Verlet integration — symplectic integrator for Newtonian mechanics
// =============================================================================

/**
 * Advances position and velocity by one time-step `dt` using the
 * velocity-Verlet algorithm (symplectic, second-order accurate).
 *
 * NOTE: This single-step variant assumes constant acceleration over the step.
 * For variable acceleration, pass the average of the old and new accelerations.
 *
 * @param pos - Current position.
 * @param vel - Current velocity.
 * @param acc - Acceleration at the current step (assumed constant).
 * @param dt  - Time-step size.
 * @returns   Updated `{ pos, vel }` after the step.
 */
export function velocityVerletStep(
  pos: Vec2,
  vel: Vec2,
  acc: Vec2,
  dt: number,
): { pos: Vec2; vel: Vec2 } {
  // x(t + dt) = x(t) + v(t)*dt + 0.5*a(t)*dt²
  const newPos: Vec2 = {
    x: pos.x + vel.x * dt + 0.5 * acc.x * dt * dt,
    y: pos.y + vel.y * dt + 0.5 * acc.y * dt * dt,
  };
  // v(t + dt) = v(t) + a(t)*dt  (single-step; caller averages acc if needed)
  const newVel: Vec2 = {
    x: vel.x + acc.x * dt,
    y: vel.y + acc.y * dt,
  };
  return { pos: newPos, vel: newVel };
}

// =============================================================================
// Runge-Kutta 4 — generic fourth-order ODE integrator
// =============================================================================

/**
 * Advances an ODE state vector by one time-step `dt` using the classical
 * fourth-order Runge-Kutta (RK4) method.
 *
 * Suitable for any first-order ODE system, including the pendulum ODE after
 * reducing to a system of two first-order equations.
 *
 * @param state - Current state vector (arbitrary length).
 * @param t     - Current time.
 * @param dt    - Time-step size.
 * @param deriv - Function returning d(state)/dt given state and time.
 * @returns     New state vector after advancing by `dt`.
 */
export function rungeKutta4(
  state: number[],
  t: number,
  dt: number,
  deriv: (s: number[], t: number) => number[],
): number[] {
  const n = state.length;

  // k1 = f(state, t)
  const k1 = deriv(state, t);

  // k2 = f(state + 0.5*dt*k1, t + 0.5*dt)
  const s2 = state.map((v, i) => v + 0.5 * dt * k1[i]);
  const k2 = deriv(s2, t + 0.5 * dt);

  // k3 = f(state + 0.5*dt*k2, t + 0.5*dt)
  const s3 = state.map((v, i) => v + 0.5 * dt * k2[i]);
  const k3 = deriv(s3, t + 0.5 * dt);

  // k4 = f(state + dt*k3, t + dt)
  const s4 = state.map((v, i) => v + dt * k3[i]);
  const k4 = deriv(s4, t + dt);

  // Combine: state_new = state + (dt/6) * (k1 + 2*k2 + 2*k3 + k4)
  const newState = new Array<number>(n);
  for (let i = 0; i < n; i++) {
    newState[i] =
      state[i] + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  }
  return newState;
}

// =============================================================================
// Gravitational acceleration — point-mass gravity
// =============================================================================

/** Newton's gravitational constant (SI units: m³ kg⁻¹ s⁻²). */
const G_DEFAULT = 6.674e-11;

/**
 * Computes the gravitational acceleration experienced by `body` due to a
 * point mass at `source`.
 *
 * The returned vector points from `body` toward `source` (attraction).
 * Returns a zero vector when the two positions coincide (r = 0) to prevent
 * division by zero.
 *
 * @param body       - Position of the body experiencing gravity.
 * @param source     - Position of the attracting mass.
 * @param sourceMass - Mass of the attracting body (kg or simulation units).
 * @param G          - Gravitational constant (defaults to 6.674e-11).
 * @returns          Acceleration vector at `body` due to `source`.
 */
export function gravitationalAcceleration(
  body: Vec2,
  source: Vec2,
  sourceMass: number,
  G: number = G_DEFAULT,
): Vec2 {
  const diff = vec2Sub(source, body); // vector pointing toward source
  const dist = vec2Length(diff);
  if (dist === 0) return { x: 0, y: 0 };
  // |a| = G * M / r²;  direction = diff / dist
  const magnitude = (G * sourceMass) / (dist * dist);
  return vec2Scale(vec2Normalize(diff), magnitude);
}
