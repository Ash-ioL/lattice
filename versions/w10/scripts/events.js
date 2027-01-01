let keys = {};
let canvas = document.getElementById("whiteboard");
let currentMouseEvents = {
    click() {
    },
    move() {
    },
    hold() {
    },
    scroll() {
    },
};
let currentMouseEvents2 = {
    click() {
    },
    move() {
    },
    hold() {
    },
    scroll() {
    },
};
let currentKeyboardEvents = {
    keyHold(keys) {
    },
    keyDown(key) { },
    keyUp(key) { },
};
let currentKeyboardEvents2 = {
    keyHold(keys) {
    },
    keyDown(key) { },
    keyUp(key) { },
};
let currentForeverEvent = {
    run() {
    },
};
let mouseIsDown = false;
export let scrollY = 0;
export function isMouseDown() {
    return mouseIsDown;
}
export function initMouseEvents(canvas) {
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
    });
}
export function keyboardTasks() {
    currentKeyboardEvents.keyHold(keys);
    currentKeyboardEvents2.keyHold(keys);
}
export function setMouseEvents(newMouseEvents) {
    currentMouseEvents = newMouseEvents;
}
export function setMouseEvents2(newMouseEvents) {
    currentMouseEvents2 = newMouseEvents;
}
export function setKeyboardEvents(newKeyboardEvents) {
    currentKeyboardEvents = newKeyboardEvents;
}
export function setKeyBoardEvents2(newKeyboardEvents) {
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
        keyHold(keys) {
        },
        keyDown(key) {
        },
        keyUp(key) {
        },
    };
}
export function resetKeyboardEvents2() {
    currentKeyboardEvents2 = {
        keyHold(keys) {
        },
        keyDown(key) {
        },
        keyUp(key) {
        },
    };
}
export function setForeverEvent(newForeverEvent) {
    currentForeverEvent = newForeverEvent;
}
export function resetForeverEvent() {
    currentForeverEvent = {
        run() { },
    };
}
import { Telemetry } from "./telemetryManager.js";
import { MouseUtil } from "./util.js";
//# sourceMappingURL=events.js.map