let keys = {};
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
        currentMouseEvents.move();
        currentMouseEvents2.move();
    });
    canvas.addEventListener("mousedown", (event) => {
        MouseUtil.setPosition(event.clientX, event.clientY);
        mouseIsDown = true;
    });
    canvas.addEventListener("mouseup", () => {
        mouseIsDown = false;
    });
    canvas.addEventListener("wheel", () => {
        currentMouseEvents.scroll();
        currentMouseEvents2.scroll();
    });
    recordWheel();
}
export function initKeyboardEvents() {
    window.addEventListener("keydown", (e) => {
        keys[e.key] = true;
        currentKeyboardEvents.keyDown(e.key);
    });
    window.addEventListener("keyup", (e) => {
        keys[e.key] = false;
        currentKeyboardEvents.keyUp(e.key);
    });
}
export function mouseTasks() {
    if (mouseIsDown) {
        currentMouseEvents.hold();
        currentMouseEvents2.hold();
    }
    currentForeverEvent.run();
}
function recordWheel() {
    window.addEventListener("wheel", (e) => {
        scrollY += e.deltaY;
    });
}
export function keyboardTasks() {
    currentKeyboardEvents.keyHold(keys);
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
export function resetMouseEvents() {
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
export function resetKeyboardEvents() {
    currentKeyboardEvents = {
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
import { MouseUtil } from "./util.js";
//# sourceMappingURL=events.js.map