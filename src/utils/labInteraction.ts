/**
 * Attaches a tap/click picker to a 3D lab canvas that works with mouse, touch
 * and pen/stylus (smart boards):
 * - selects only when the pointer moved less than the input-specific tolerance
 * - multi-touch gestures (pinch zoom / two-finger rotate) never trigger a selection
 */
export function attachTapPicker(
  element: HTMLElement,
  onTap: (clientX: number, clientY: number) => void,
): () => void {
  let activePointers = 0;
  let downX = 0;
  let downY = 0;
  let multiTouchUsed = false;

  const onPointerDown = (event: PointerEvent) => {
    activePointers += 1;
    if (activePointers === 1) {
      downX = event.clientX;
      downY = event.clientY;
      multiTouchUsed = false;
    } else {
      multiTouchUsed = true;
    }
  };

  const onPointerUp = (event: PointerEvent) => {
    activePointers = Math.max(0, activePointers - 1);
    if (activePointers > 0 || multiTouchUsed) return;
    const tolerance = event.pointerType === 'mouse' ? 6 : 14;
    if (Math.hypot(event.clientX - downX, event.clientY - downY) > tolerance) return;
    onTap(event.clientX, event.clientY);
  };

  const onPointerCancel = () => {
    activePointers = 0;
    multiTouchUsed = true;
  };

  element.addEventListener('pointerdown', onPointerDown);
  element.addEventListener('pointerup', onPointerUp);
  element.addEventListener('pointercancel', onPointerCancel);
  return () => {
    element.removeEventListener('pointerdown', onPointerDown);
    element.removeEventListener('pointerup', onPointerUp);
    element.removeEventListener('pointercancel', onPointerCancel);
  };
}
