import { DrawUtil } from "./util.js";
import { ctx, canvas, currentBackgroundMode, currentCursorMode, resetBackground } from "./main.js";
import { BackgroundMode, CursorMode, setCurrentModes } from "./main.js";
import { drawBackground, initBackground, updateInputSeed } from "./background.js";
import { drawCursor, initCursor } from "./cursor.js";
import { resetForeverEvent, resetMouseEvents1, resetMouseEvents2, resetKeyboardEvents1, resetKeyboardEvents2 } from "./events.js";
import { Icons } from "./components/Icons.js";
import { Notifications } from "./notifications.js";

let sidePanel = document.getElementById("side-panel")
let arrow = document.getElementById("arrow");
let seedInput: HTMLInputElement = document.getElementById("seed-input") as HTMLInputElement;

seedInput!.addEventListener("input", () => {
    if (seedInput!.value === "" || seedInput!.value === "-") {
        return;
    }

    let val = Number(seedInput!.value);
    if (val > 2147483646) {
        seedInput!.value = "2147483646";
        return;
    } else if (val < -1) {
        seedInput!.value = "-1";
        return;
    }

    updateInputSeed(Number(seedInput!.value));
    resetBackgroundAndCursor(currentBackgroundMode, currentCursorMode);
});

arrow!.addEventListener("click", () => {
    sidePanel!.classList.toggle("out");
});
// readColor();
// readBackground();

let cursorRadios: HTMLElement[] = Array.from(document.getElementById("cursor-radios")!.querySelectorAll('input[type="radio"]'));
let backgroundRadios: HTMLElement[] = Array.from(document.getElementById("background-radios")!.querySelectorAll('input[type="radio"]'));
let primaryColor: HTMLInputElement = document.getElementById("primary-color") as HTMLInputElement;
let secondaryColor: HTMLInputElement = document.getElementById("secondary-color") as HTMLInputElement;
let backgroundColor: HTMLInputElement = document.getElementById("background-color") as HTMLInputElement;

let paintbrushPrimary: HTMLInputElement = document.getElementById("paintbrush-primary") as HTMLInputElement;
let paintbrushSecondary: HTMLInputElement = document.getElementById("paintbrush-secondary") as HTMLInputElement;

(cursorRadios[0] as HTMLInputElement)!.checked = true;
(backgroundRadios[0] as HTMLInputElement)!.checked = true;

let drawingToolBar: HTMLDivElement = document.getElementById("drawing-tool-options") as HTMLDivElement;

document.querySelectorAll('.cursor-radio-option').forEach(option => {
    option.addEventListener('mouseenter', () => {
        Notifications.notify(`HOVERING: ${option.querySelector('input[type="radio"]')!.getAttribute("value")}`, 1000, "tan");
    });
});


cursorRadios.forEach(radio => {
    radio.addEventListener("change", () => {
        readCursor();
    });
});
backgroundRadios.forEach(radio => {
    radio.addEventListener("change", () => {
        readBackground();
    });
});

export function readCursor() {
    let newCursorMode = CursorMode.None;
    let curVal: string = cursorRadios.find(radio => (radio as HTMLInputElement).checked)!.getAttribute("value")!;
    if (curVal === "paintbrush") {
        drawingToolBar.classList.add("show");
    } else {
        drawingToolBar.classList.remove("show");
    }
    if (curVal === "none") {
        // Nothing
    } else if (curVal === "paintbrush") {
        newCursorMode = CursorMode.Paintbrush;
    } else if (curVal === "flashlight") {
        newCursorMode = CursorMode.Flashlight;
    } else if (curVal === "expel") {
        newCursorMode = CursorMode.Expel;
    } else if (curVal === "slow-drift") {
        newCursorMode = CursorMode.SlowDrift;
    } else if (curVal === "constellations") {
        newCursorMode = CursorMode.Constellations;
    } 

    //resetBackgroundAndCursor(currentBackgroundMode, newCursorMode);
    resetCursor(newCursorMode);
}

export function readBackground() {
    let newBackgroundMode = BackgroundMode.Primary;
    let curVal: string = backgroundRadios.find(radio => (radio as HTMLInputElement).checked)!.getAttribute("value")!;

    if (curVal === "random") {
        const enumValues = Object.values(BackgroundMode) as BackgroundMode[];
        const randomIndex = Math.floor(Math.random() * enumValues.length);
        newBackgroundMode = enumValues[randomIndex]!;
    } else if (curVal === "primary") {
        newBackgroundMode = BackgroundMode.Primary;
    } else if (curVal === "secondary") {
        newBackgroundMode = BackgroundMode.Secondary;
    } else if (curVal === "checkerboard") {
        newBackgroundMode = BackgroundMode.Checkerboard;
    } else if (curVal === "random-dots") {
        newBackgroundMode = BackgroundMode.RandomDots;
    } else if (curVal === "particles") {
        newBackgroundMode = BackgroundMode.Particles;
    } else if (curVal === "random-constellations") {
        newBackgroundMode = BackgroundMode.RandomConstellations;
    } else if (curVal === "shimmering-stars") {
        newBackgroundMode = BackgroundMode.ShimmeringStars;
    } else if (curVal == "particle-collisions") {
        newBackgroundMode = BackgroundMode.ParticleCollisions;  
    } else if (curVal == "bfs-islands") {
        newBackgroundMode = BackgroundMode.BFSIslands;
    } else if (curVal == "perlin-noise") {
        newBackgroundMode = BackgroundMode.PerlinNoise;
    } else if (curVal == "cave-carving") {
        newBackgroundMode = BackgroundMode.CaveCarving;
    } else if (curVal == "map") {
        newBackgroundMode = BackgroundMode.Map;
    } else if (curVal == "mandelbrot") {
        newBackgroundMode = BackgroundMode.Mandelbrot;
    } else if (curVal == "bridson") {
        newBackgroundMode = BackgroundMode.Bridson;
    } else if (curVal == "conways") {
        newBackgroundMode = BackgroundMode.Conways;
    } else if (curVal == "maze") {
        newBackgroundMode = BackgroundMode.Maze;
    } else if (curVal =="circular-maze") {
        newBackgroundMode = BackgroundMode.CircularMaze;  
    } else {
        newBackgroundMode = BackgroundMode.None;
    } 

    resetBackgroundAndCursor(newBackgroundMode, currentCursorMode);
}

// primaryColor!.addEventListener("input", (event) => {
//     resetBackgroundAndCursor(currentBackgroundMode, currentCursorMode);
// });

// secondaryColor!.addEventListener("input", (event) => {
//     resetBackgroundAndCursor(currentBackgroundMode, currentCursorMode);
// });

backgroundColor!.addEventListener("input", (event) => {
    setBackgroundColor(backgroundColor!.value);
});

export function getColor() {
    if (Math.random() < 0.3) {
        return (secondaryColor! as HTMLInputElement).value;
    } else {
        return (primaryColor! as HTMLInputElement).value;
    }
}

export function getPrimaryColor() {
    return (primaryColor! as HTMLInputElement).value;
}

export function getSecondaryColor() {
    return (secondaryColor! as HTMLInputElement).value;
}

export function getBackgroundColor() {
    return (backgroundColor! as HTMLInputElement).value;
}

export function getPaintbrushPrimaryColor() {
    return (paintbrushPrimary! as HTMLInputElement).value;
}

export function setPaintbrushPrimaryColor(color: string) {
    (paintbrushPrimary! as HTMLInputElement).value = color;
}

export function setPaintbrushSecondaryColor(color: string) {
    (paintbrushSecondary! as HTMLInputElement).value = color;
}

export function getPaintbrushSecondaryColor() {
    return (paintbrushSecondary! as HTMLInputElement).value;
}

export function resetBackgroundAndCursor(newBackgroundMode: BackgroundMode, newCursorMode: CursorMode) {
    DrawUtil.clearScreen(ctx);
    resetForeverEvent();
    resetMouseEvents1();
    resetMouseEvents2();
    resetKeyboardEvents1();
    resetKeyboardEvents2();
    setCurrentModes(newCursorMode, newBackgroundMode);
    setBackgroundColor(getBackgroundColor());
    Icons.clearBackgroundControls();
    Icons.clearCursorControls();
    Icons.clearBackgroundMetrics();
    Icons.clearCursorMetrics();
    initCursor(ctx, newCursorMode);
    initBackground(ctx, newBackgroundMode);
}

export function resetCursor(newCursorMode: CursorMode) {
    DrawUtil.clearScreen(ctx);
    resetForeverEvent();
    resetMouseEvents1();
    resetKeyboardEvents2();
    setCurrentModes(newCursorMode, currentBackgroundMode);
    setBackgroundColor(getBackgroundColor());
    Icons.clearCursorControls();
    Icons.clearCursorMetrics();
    initCursor(ctx, newCursorMode);
}

function setBackgroundColor(color: string) {
    document.getElementById("whiteboard")!.style.background = color;
}