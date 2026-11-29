// Loads the motion runtime on demand, after hydration, so it stays out of the
// initial JavaScript that blocks the main thread. Shared by all motion wrappers.
type MotionModule = typeof import("motion");

let promise: Promise<MotionModule> | null = null;

export const loadMotion = () => (promise ??= import("motion"));
