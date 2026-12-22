/** True when the page is allowed to animate (set before first paint by the boot script). */
export const motionOn = () => document.documentElement.hasAttribute("data-motion");

/** True for a mouse or trackpad; hover effects are pointless on a touch screen. */
export const hasHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** A burst of short lines at a point, for taps on the till and the rate buttons. */
export function spark(event: { clientX: number; clientY: number; currentTarget: Element }, colour = "#00D084", count = 9) {
  if (!motionOn()) return;
  const box = event.currentTarget.getBoundingClientRect();
  // A click made with the keyboard has no position, so it bursts from the middle of the button.
  const fromKeyboard = event.clientX === 0 && event.clientY === 0;
  const x = fromKeyboard ? box.left + box.width / 2 : event.clientX;
  const y = fromKeyboard ? box.top + box.height / 2 : event.clientY;
  for (let i = 0; i < count; i++) {
    const line = document.createElement("i");
    line.className = "spark";
    line.style.cssText = `left:${x}px;top:${y}px;background:${colour}`;
    document.body.append(line);
    const turn = `rotate(${(360 / count) * i}deg)`;
    line
      .animate(
        [
          { transform: `${turn} translateY(-8px) scaleY(1)`, opacity: 1 },
          { transform: `${turn} translateY(-38px) scaleY(0.1)`, opacity: 0 },
        ],
        { duration: 460, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
      )
      .finished.finally(() => line.remove());
  }
}
