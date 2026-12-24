let keys: Record<string, boolean> = {};
let canvas = document.getElementById("whiteboard") as HTMLCanvasElement;

export interface MouseEvents {
    click(): void;
    move(): void;
    hold(): void;
    scroll(): void;
    up?(): void;
}

export interface KeyboardEvents {
    keyHold(keys: Record<string, boolean | undefined>): void;
    keyDown(key: string): void;
    keyUp(key: string): void;
}

export interface ForeverEvent {
    run(): void;
}

let currentMouseEvents: MouseEvents = {
    click() {

    },
    move() {

    },
    hold() {

    },
    scroll() {

    },
}

let currentMouseEvents2: MouseEvents = {
    click() {

    },
    move() {

    },
    hold() {

    },
    scroll() {

    },
}

let currentKeyboardEvents: KeyboardEvents = {
    keyHold(keys: Record<string, boolean | undefined>) {

    },
    keyDown(key: string) {},
    keyUp(key: string) {},
}

let currentKeyboardEvents2: KeyboardEvents = {
    keyHold(keys: Record<string, boolean | undefined>) {

    },
    keyDown(key: string) {},
    keyUp(key: string) {},
}

let currentForeverEvent: ForeverEvent = {
    run() {

    },
}

let mouseIsDown = false;
export let scrollY = 0;

export function isMouseDown() {
    return mouseIsDown;
}

export function initMouseEvents(canvas: HTMLCanvasElement) {
    canvas.addEventListener("click", () => {
        currentMouseEvents.click();
        currentMouseEvents2.click();
    });
    canvas.addEventListener("mousemove", (event) => {
        MouseUtil.setPosition(event.clientX, event.clientY);
        if (!Telemetry.entries["cursor-bar/grabbing"]) {
            currentMouseEvents.move();
            currentMouseEvents2.move();
        }

        // hold
        mouseIsDown = (event.buttons & 1) === 1;
    });
    canvas.addEventListener("mousedown", (event) => {
        MouseUtil.setPosition(event.clientX, event.clientY);
        mouseIsDown = true;
    });
    canvas.addEventListener("mouseup", () => {
        mouseIsDown = false;
        currentMouseEvents.up?.();
        currentMouseEvents2.up?.();
    });
    canvas.addEventListener("wheel", () => {
        currentMouseEvents.scroll();
        currentMouseEvents2.scroll();
    });
    canvas.addEventListener("mouseleave", () => {
        mouseIsDown = false;
        currentMouseEvents.up?.();
        currentMouseEvents2.up?.();
    });
    recordWheel();
}

export function initKeyboardEvents() {
    window.addEventListener("keydown", (e) => {
        keys[e.key] = true;
        currentKeyboardEvents.keyDown(e.key);
        currentKeyboardEvents2.keyDown(e.key);
    });
    window.addEventListener("keyup", (e) => {
        keys[e.key] = false;
        currentKeyboardEvents.keyUp(e.key);
    });
}

export function mouseTasks() {
    if (mouseIsDown && !Telemetry.entries["cursor-bar/grabbing"]) {
        currentMouseEvents.hold();
        currentMouseEvents2.hold();
    }
    currentForeverEvent.run();
}

function recordWheel() {
    canvas.addEventListener("wheel", (e) => {
        if (e.target !== canvas) {
            return;
        }
        scrollY += e.deltaY;
    })
}


export function keyboardTasks() {
    currentKeyboardEvents.keyHold(keys);
    currentKeyboardEvents2.keyHold(keys);
}

export function setMouseEvents(newMouseEvents: MouseEvents) {
    currentMouseEvents = newMouseEvents;
}

export function setMouseEvents2(newMouseEvents: MouseEvents) {
    currentMouseEvents2 = newMouseEvents;
}

export function setKeyboardEvents(newKeyboardEvents: KeyboardEvents) {
    currentKeyboardEvents = newKeyboardEvents;
}

export function setKeyBoardEvents2(newKeyboardEvents: KeyboardEvents) {
    currentKeyboardEvents2 = newKeyboardEvents;
}
export function resetMouseEvents1() {
    currentMouseEvents = {
        click() {

        },
        move() {

        },
        hold() {

        },
        scroll() {

        },
    };
}

export function resetMouseEvents2() {
    currentMouseEvents2 = {
        click() {

        },
        move() {

        },
        hold() {

        },
        scroll() {

        },
    };
}

export function resetKeyboardEvents1() {
    currentKeyboardEvents = {
        keyHold(keys: Record<string, boolean | undefined>) {

        },
        keyDown(key: string) {

        },
        keyUp(key: string) {

        },
    }
}

export function resetKeyboardEvents2() {
    currentKeyboardEvents2 = {
        keyHold(keys: Record<string, boolean | undefined>) {

        },
        keyDown(key: string) {

        },
        keyUp(key: string) {

        },
    }
}

export function setForeverEvent(newForeverEvent: ForeverEvent) {
    currentForeverEvent = newForeverEvent;
}

export function resetForeverEvent() {
    currentForeverEvent = {
        run() {},
    }
}

import { Telemetry } from "./telemetryManager.js";
import { MouseUtil } from "./util.js";
