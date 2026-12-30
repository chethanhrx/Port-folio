export interface TiltState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
}

export const INITIAL_TILT: TiltState = {
  rotateX: 0,
  rotateY: 0,
  glareX: 50,
  glareY: 50,
};

export function computePaperTilt(
  clientX: number,
  clientY: number,
  rect: DOMRect,
  maxDeg = 6
): TiltState {
  const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

  return {
    rotateX: (0.5 - py) * maxDeg * 2,
    rotateY: (px - 0.5) * maxDeg * 2,
    glareX: px * 100,
    glareY: py * 100,
  };
}
