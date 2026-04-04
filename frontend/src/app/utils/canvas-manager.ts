/**
 * CanvasManager — framework-agnostic utility for canvas-based simulations and minigames.
 *
 * Handles DPI scaling, resize observation, and the requestAnimationFrame loop so that
 * individual components only need to supply a render function.
 */

/** Returns the logical (CSS) size of a canvas element. */
export function getLogicalSize(canvas: HTMLCanvasElement): { width: number; height: number } {
  return {
    width: canvas.clientWidth,
    height: canvas.clientHeight,
  };
}

/**
 * Returns true when the viewport width is below 768 px, indicating a mobile device.
 * Components can use this to show a "best on larger screen" notice.
 */
export function isMobileViewport(): boolean {
  return window.innerWidth < 768;
}

/**
 * CanvasManager encapsulates the boilerplate required by canvas-based components:
 * - DPI / HiDPI scaling
 * - ResizeObserver integration
 * - requestAnimationFrame loop with delta-time computation
 */
export class CanvasManager {
  private readonly canvas: HTMLCanvasElement;
  private resizeObserver: ResizeObserver | null = null;
  private animationFrameId: number | null = null;
  private lastTimestamp: number | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.applyDpiScaling();
  }

  // ---------------------------------------------------------------------------
  // DPI scaling
  // ---------------------------------------------------------------------------

  private applyDpiScaling(): void {
    const dpr = window.devicePixelRatio ?? 1;
    const logicalWidth = this.canvas.clientWidth;
    const logicalHeight = this.canvas.clientHeight;

    // Set physical pixel dimensions.
    this.canvas.width = Math.round(logicalWidth * dpr);
    this.canvas.height = Math.round(logicalHeight * dpr);

    // Ensure the CSS size stays at logical dimensions.
    this.canvas.style.width = `${logicalWidth}px`;
    this.canvas.style.height = `${logicalHeight}px`;

    // Scale the 2D context so callers can work in logical pixels.
    const ctx = this.canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  // ---------------------------------------------------------------------------
  // Resize handling
  // ---------------------------------------------------------------------------

  /**
   * Observe the canvas for size changes.  Whenever the element is resized the
   * DPI scaling is recomputed and onResize is called with the new logical
   * dimensions (in CSS pixels).
   */
  observeResize(onResize: (width: number, height: number) => void): void {
    this.resizeObserver?.disconnect();

    this.resizeObserver = new ResizeObserver(() => {
      this.applyDpiScaling();
      const { width, height } = getLogicalSize(this.canvas);
      onResize(width, height);
    });

    this.resizeObserver.observe(this.canvas);
  }

  // ---------------------------------------------------------------------------
  // Animation loop
  // ---------------------------------------------------------------------------

  /**
   * Start the requestAnimationFrame loop. renderFn receives the elapsed
   * time in seconds since the previous frame (delta-time).
   *
   * Calling start while a loop is already running first cancels the previous
   * loop before starting a new one.
   */
  start(renderFn: (dt: number) => void): void {
    this.stopLoop();

    const tick = (timestamp: number): void => {
      const dt = this.lastTimestamp !== null ? (timestamp - this.lastTimestamp) / 1000 : 0;
      this.lastTimestamp = timestamp;
      renderFn(dt);
      this.animationFrameId = requestAnimationFrame(tick);
    };

    this.animationFrameId = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    this.lastTimestamp = null;
  }

  // ---------------------------------------------------------------------------
  // Cleanup
  // ---------------------------------------------------------------------------

  /** Cancel the animation loop and disconnect the ResizeObserver. */
  destroy(): void {
    this.stopLoop();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
  }
}
