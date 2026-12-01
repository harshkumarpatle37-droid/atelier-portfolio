// Shared normalised pointer (-1..1). The 3D canvas ignores pointer events so
// the page stays clickable, so we track the pointer on window instead.
export const pointer = { x: 0, y: 0 };

let attached = false;
export function attachPointer() {
  if (attached || typeof window === "undefined") return;
  attached = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true }
  );
}
