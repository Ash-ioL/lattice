import { Telemetry } from "./telemetryManager.js";
import { MouseUtil } from "./util.js";

let cursorContainer: HTMLDivElement = document.getElementById("cursor-options") as HTMLDivElement;
let icon: HTMLElement = document.getElementById("pencil-icon") as HTMLElement;
let toolOptions: HTMLDivElement = document.getElementById("drawing-tool-options") as HTMLDivElement;
let isHeld: boolean = false;
let offset: number[] = [0, 0];
let prevTime = -1;


icon.addEventListener("pointerdown", () => {
    let rect = icon.getBoundingClientRect();
    isHeld = true;
    offset[0] = rect.left - MouseUtil.x()!;
    offset[1] = rect.top - MouseUtil.y()!;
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

function adjustPosition(x?: number, y?: number): void {
    let rect = cursorContainer.getBoundingClientRect();
    let width = rect.width;
    let height = rect.height;

    if (toolOptions.classList.contains("show")) {
        height += toolOptions.getBoundingClientRect().height;
    }

    if (x === undefined || y === undefined) {
        x = rect.left;
        y = rect.top;
    }

    if (x! < 0) x = 0;
    else if (x! > window.innerWidth - width) {
        x! = window.innerWidth - width;
    }
    if (y! < 0) y = 0;
    else if (y! > window.innerHeight - height) {
        y = window.innerHeight - height;
    }

    cursorContainer.style.left = `${x}px`;
    cursorContainer.style.top = `${y}px`;
}

export function cursorMover() {
    if (isHeld) {
        let newX = MouseUtil.x()! + offset[0]!;
        let newY = MouseUtil.y()! + offset[1]!;
        adjustPosition(newX, newY);
        icon.style.cursor = "grabbing";
        Telemetry.entries["cursor-bar/grabbing"] = true;
    } else {
        adjustPosition();
        icon.style.cursor = "grab";
        Telemetry.entries["cursor-bar/grabbing"] = false;
    }
}
// grtabbing should not trigger click events