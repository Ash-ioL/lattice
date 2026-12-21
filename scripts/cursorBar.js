import { MouseUtil } from "./util.js";
let cursorContainer = document.getElementById("cursor-options");
let options = document.getElementById("expanded-cursor-options");
let icon = document.getElementById("pencil-icon");
let isHeld = false;
let offset = [0, 0];
let prevTime = -1;
icon.addEventListener("pointerdown", () => {
    let rect = icon.getBoundingClientRect();
    isHeld = true;
    offset[0] = rect.left - MouseUtil.x();
    offset[1] = rect.top - MouseUtil.y();
    prevTime = performance.now();
});
function clickOff() {
    isHeld = false;
    let elapsed = performance.now() - prevTime;
    if (elapsed < 200) {
        cursorContainer.classList.toggle("open");
        adjustPosition();
    }
}
window.addEventListener("pointerup", () => {
    clickOff();
});
window.addEventListener("pointerleave", () => {
    clickOff();
});
window.addEventListener("pointercancel", () => {
    clickOff();
});
function adjustPosition(x, y) {
    let rect = cursorContainer.getBoundingClientRect();
    let width = rect.width;
    let height = rect.height;
    if (x === undefined || y === undefined) {
        x = rect.left;
        y = rect.top;
    }
    if (x < 0)
        x = 0;
    else if (x > window.innerWidth - width) {
        x = window.innerWidth - width;
    }
    if (y < 0)
        y = 0;
    else if (y > window.innerHeight - height) {
        y = window.innerHeight - height;
    }
    cursorContainer.style.left = `${x}px`;
    cursorContainer.style.top = `${y}px`;
}
export function cursorMover() {
    if (isHeld) {
        let newX = MouseUtil.x() + offset[0];
        let newY = MouseUtil.y() + offset[1];
        adjustPosition(newX, newY);
        icon.style.cursor = "grabbing";
    }
    else {
        adjustPosition();
        icon.style.cursor = "grab";
    }
}
let drawingToolBar = document.getElementById("drawing-tool-bar");
//# sourceMappingURL=cursorBar.js.map