import { BackgroundMode, ctx, getCtx, getParticleManager } from "./main.js";
import { ColorUtil, DrawUtil, MouseUtil, RandomUtil } from "./util.js";
import { getBackgroundColor, getColor, getPrimaryColor, getSecondaryColor } from "./input.js";
import Particle from "./components/Particle.js";
import ParticleManager from "./components/ParticleManager.js";
import { getPerlinGrid, drawMap, drawCaves, drawIslands, drawRawPerlinGrid } from "./algorithms/perlin.js";
import { RNG } from "./util.js";
import type { KeyboardEvents, MouseEvents } from "./events.js";
import { resetKeyboardEvents1, resetMouseEvents2, setKeyboardEvents, setMouseEvents } from "./events.js";
import { requestFrame, type BrotVars } from "./algorithms/mandelbrot.js";
import { drawPoints, getPoints } from "./algorithms/poissonDiskSampling.js";
import { drawGrid, updateGridIfTime, initGrid, exportGrid, importGrid, clearGrid, toggleAtMouse } from "./algorithms/conways.js";
import { drawMaze, makeMaze, clearVisited, setMode, traverseIfTime, putInitPointer, setMazeSize, isVisitedEmpty } from "./algorithms/maze.js";
import type { MazeBox } from "./components/MazeBox.js";
import { Icons } from "./components/Icons.js";
import { Telemetry } from "./telemetryManager.js";

let numCircles: number = 50;

let backgroundManager = new ParticleManager(getCtx());

let perlinGrid: Array<Array<number>>;
let seed: number = Math.floor(Math.random() * 1000);
let mandelbrotVars: BrotVars = {
    center: [0, 0],
    stepSize: 0.05,
    zoom: 2.25,
    k: 50,
}
let bridsonPoints: Array<Array<number>> = [];
let maze: Array<Array<MazeBox>> = [];
let isTraversingMaze: boolean = false;
let octaves = 4;
let inputSeed = -1;

export function updateInputSeed(seed: number) {
    inputSeed = seed;
}

function setSeed() {
    seed = inputSeed === -1 ? Math.floor(Math.random() * 2147483647) : inputSeed;
    RNG.setSeed(seed);
}

function initParticleCollisions() {
    backgroundManager.clearAll();
    for (let i: number = 0; i < numCircles; i++) {
        const coords = RandomUtil.windowPosition();
        let particle: Particle = new Particle(
            ctx, coords[0]!, coords[1]!, RandomUtil.randInt(-25, 25), RandomUtil.randInt(-25, 25), Math.floor(Math.random() * 5 + 15), 0, true
        );
        backgroundManager.add(particle);
    }
}

function initRandomDots() {
    backgroundManager.clearAll();
    for (let i: number = 0; i < numCircles; i++) {
        const coords = RandomUtil.windowPosition();
        let particle: Particle = new Particle(
            ctx,
            coords[0]!,
            coords[1]!,
            0,
            0,
            Math.floor(Math.random() * 10 + 5),
            0,
            false
        );
        backgroundManager.add(particle);
    }
}

function initParticles() {
    backgroundManager.clearAll();
    for (let i: number = 0; i < numCircles; i++) {
        const coords = RandomUtil.windowPosition();
        let particle: Particle = new Particle(
            ctx,
            coords[0]!,
            coords[1]!,
            RandomUtil.randInt(-10, 10),
            RandomUtil.randInt(-10, 10),
            Math.floor(Math.random() * 10 + 5),
            0,
            true
        );
        backgroundManager.add(particle);
    }
}

function initShimmeringStars() {
    backgroundManager.clearAll();
    for (let i: number = 0; i < numCircles; i++) {
        const coords = RandomUtil.windowPosition();
        let particle: Particle = new Particle(
            ctx,
            coords[0]!,
            coords[1]!,
            RandomUtil.randInt(-0.1, 0.1),
            RandomUtil.randInt(-0.1, 0.1),
            Math.floor(Math.random() * 3 + 2),
            0,
            true,
            RandomUtil.randInt(1, 5) / 100,
            Math.random() * Math.PI * 2
        );
        backgroundManager.add(particle);
    }
}

function initConstellations() {
    backgroundManager.clearAll();
    for (let i: number = 0; i < numCircles; i++) {
        const coords = RandomUtil.windowPosition();
        let particle: Particle = new Particle(
            ctx,
            coords[0]!,
            coords[1]!,
            RandomUtil.randInt(-10, 10),
            RandomUtil.randInt(-10, 10),
            Math.floor(Math.random() * 10 + 5),
            0,
            true
        );
        backgroundManager.add(particle);
    }
}

export function initBackground(ctx: CanvasRenderingContext2D, currentBackgroundMode: BackgroundMode) {
    backgroundManager.clearAll();
    resetKeyboardEvents1();
    resetMouseEvents2();
    Icons.clearControls();
    Icons.clearMetrics();
    octaves = 4;
    setSeed();

    if (currentBackgroundMode === BackgroundMode.Particles || currentBackgroundMode === BackgroundMode.RandomConstellations || currentBackgroundMode === BackgroundMode.RandomDots || currentBackgroundMode === BackgroundMode.ShimmeringStars || currentBackgroundMode === BackgroundMode.ParticleCollisions) {
        if (currentBackgroundMode === BackgroundMode.RandomConstellations) initConstellations();
        else if (currentBackgroundMode === BackgroundMode.RandomDots) initRandomDots();
        else if (currentBackgroundMode === BackgroundMode.ShimmeringStars) initShimmeringStars();
        else if (currentBackgroundMode === BackgroundMode.ParticleCollisions) initParticleCollisions();
        else if (currentBackgroundMode === BackgroundMode.Particles) initParticles();

        Icons.addMetric("Seed", () => seed + "")
        Icons.addMetric("# Circles", () => numCircles+"");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getE(),
                "# Circles +(x) (Redraw)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getQ(),
                "# Circles -(x) (Redraw)"
            )
        )
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key) {
                if (key === "r") {
                    setSeed();
                    if (currentBackgroundMode === BackgroundMode.RandomConstellations) initConstellations();
                    else if (currentBackgroundMode === BackgroundMode.RandomDots) initRandomDots();
                    else if (currentBackgroundMode === BackgroundMode.ShimmeringStars) initShimmeringStars();
                    else if (currentBackgroundMode === BackgroundMode.ParticleCollisions) initParticleCollisions();
                    else if (currentBackgroundMode === BackgroundMode.Particles) initParticles();
                }
                else if (key === "`") {
                    navigator.clipboard.writeText(seed + "");
                }
                else if (key === "e") {
                    if (numCircles > 1000) numCircles += 100;
                    else if (numCircles > 100) numCircles += 50;
                    else if (numCircles > 10) numCircles += 10;
                    else numCircles += 1;
                    numCircles = Math.min(5000, numCircles);
                }
                else if (key === "q") {
                    if (numCircles > 1000) numCircles -= 100;
                    else if (numCircles > 100) numCircles -= 50;
                    else if (numCircles > 10) numCircles -= 10;
                    else numCircles -= 1;
                    numCircles = Math.max(1, numCircles);
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
        
    } else if (currentBackgroundMode === BackgroundMode.BFSIslands) {
        Icons.addMetric("Seed", () => seed + "");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key) {
                if (key === "r") {
                    setSeed();
                }
                else if (key === "`") {
                    navigator.clipboard.writeText(seed + "");
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
    } else if (currentBackgroundMode === BackgroundMode.PerlinNoise || currentBackgroundMode === BackgroundMode.Map) {
        perlinGrid = getPerlinGrid(4);
        Icons.addMetric("Seed", () => seed + "");
        Icons.addMetric("Octaves", () => octaves + "");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getE(),
                "Octaves +1 (Redraw)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getQ(),
                "Octaves -1 (Redraw)"
            )
        )
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key) {
                if (key === "r") {
                    setSeed()
                    perlinGrid = getPerlinGrid(octaves);
                } else if (key === "e") {
                    octaves += 1
                    octaves = Math.min(10, octaves);
                } else if (key === "q") {
                    octaves -= 1
                    octaves = Math.max(1, octaves);
                } else if (key === "`") {
                    navigator.clipboard.writeText(seed + "");
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
    } else if (currentBackgroundMode === BackgroundMode.CaveCarving) {
        Icons.addMetric("Seed", () => seed + "");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key) {
                if (key === "r") {
                    setSeed();
                }
                else if (key === "`") {
                    navigator.clipboard.writeText(seed + "");
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
    } else if (currentBackgroundMode === BackgroundMode.Mandelbrot) {
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean>) {
                if (keys["w"]) mandelbrotVars.center[1]! -= mandelbrotVars.stepSize * mandelbrotVars.zoom;
                if (keys["a"]) mandelbrotVars.center[0]! -= mandelbrotVars.stepSize * mandelbrotVars.zoom;
                if (keys["s"]) mandelbrotVars.center[1]! += mandelbrotVars.stepSize * mandelbrotVars.zoom;
                if (keys["d"]) mandelbrotVars.center[0]! += mandelbrotVars.stepSize * mandelbrotVars.zoom;
                if (keys["e"]) mandelbrotVars.zoom *= 0.97;
                if (keys["q"]) mandelbrotVars.zoom *= 1.03;
            },
            keyDown(key: string) {
                if (key === "r") {
                    mandelbrotVars.center[0] = 0;
                    mandelbrotVars.center[1] = 0;
                    mandelbrotVars.zoom = 2.25;
                }
            },
            keyUp(key: string) {
            }
        }
        setKeyboardEvents(
            newKeyboardEvents
        );
        Icons.addMetric("Zoom", () => mandelbrotVars.zoom.toExponential(2) + "");
        Icons.addMetric("X", () => mandelbrotVars.center[0]?.toExponential(2) + "");
        Icons.addMetric("Y", () => mandelbrotVars.center[1]?.toExponential(2) + "");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getW(),
                "Up"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getA(),
                "Left"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getS(),
                "Down"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getD(),
                "Right"
            )
        )
    } else if (currentBackgroundMode === BackgroundMode.Bridson) {
        setSeed();
        RNG.setSeed(seed);
        bridsonPoints = getPoints();
        Icons.addMetric("Seed", () => seed + "");
        Icons.addMetric("Dot Frequency", () => Telemetry.entries["bridson/grid-size"] + "");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getE(),
                "Grid Size +(x) (Redraw)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getQ(),
                "Grid Size -(x) (Redraw)"
            )
        )
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key) {
                if (key === "r") {
                    setSeed();
                    bridsonPoints = getPoints();
                }
                else if (key === "`") {
                    navigator.clipboard.writeText(seed + "");
                } else if (key === "e") {
                    let curVal = Telemetry.entries["bridson/grid-size"];
                    if (curVal < 15) Telemetry.entries["bridson/grid-size"] += 1;
                    else if (curVal < 80) Telemetry.entries["bridson/grid-size"] += 5;
                    else if (curVal < 200) Telemetry.entries["bridson/grid-size"] += 10;
                    else if (curVal < 500) Telemetry.entries["bridson/grid-size"] += 20;
                    Telemetry.entries["bridson/grid-size"] = Math.max(2, Math.min(500, Telemetry.entries["bridson/grid-size"]));
                } else if (key === "q") {
                    let curVal = Telemetry.entries["bridson/grid-size"];
                    if (curVal > 200) Telemetry.entries["bridson/grid-size"] -= 10;
                    else if (curVal > 80) Telemetry.entries["bridson/grid-size"] -= 5;
                    else if (curVal > 15) Telemetry.entries["bridson/grid-size"] -= 2;
                    else Telemetry.entries["bridson/grid-size"] -= 1;
                    Telemetry.entries["bridson/grid-size"] = Math.max(2, Math.min(500, Telemetry.entries["bridson/grid-size"]));
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
    } else if (currentBackgroundMode === BackgroundMode.Conways) {
        setSeed();
        Icons.addMetric("Seed", () => seed + "");
        Icons.addMetric("Rows", () => Telemetry.entries["conways/size"] + "");
        Icons.addMetric("Interval (ms)", () => Telemetry.entries["conways/interval"] + "");
        Icons.addMetric("Paused", () => Telemetry.entries["conways/paused"] ? "Yes" : "No");
        Icons.addMetric("Auto Reset", () => Telemetry.entries["conways/autoReset"] ? "Yes" : "No");
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getE(),
                "Rows +(x) (Redraw)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getQ(),
                "Rows -(x) (Redraw)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getA(),
                "Interval -(x)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getD(),
                "Interval +(x)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.get1(),
                "Pause/Resume"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getLClick(),
                "Toggle Cell (Paused & Cursor=Pointer)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getC(),
                "Copy Grid (Paused)"
            )
        );
        Icons.addControl(
            Icons.getControl(
                Icons.getV(),
                "Paste Grid (Paused)"
            )
        );
        Icons.addControl(
            Icons.getControl(
                Icons.getB(),
                "Clear Grid (Paused)"
            )
        );
        Icons.addControl(
            Icons.getControl(
                Icons.getW(),
                "Toggle Auto Reset (Paused)"
            )
        );
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            async keyDown(key) {
                if (key === "r") {
                    setSeed();
                    initGrid();
                } else if (key === "q") {
                    let size = Telemetry.entries["conways/size"];
                    if (size < 15 && size > 2) Telemetry.entries["conways/size"] -= 1;
                    else if (size < 80) Telemetry.entries["conways/size"] -= 5;
                    else if (size < 200) Telemetry.entries["conways/size"] -= 10;
                    else Telemetry.entries["conways/size"] -= 20;
                    Telemetry.entries["conways/size"] = Math.max(3, Math.min(300, Telemetry.entries["conways/size"]));
                } else if (key === "e") {
                    let size = Telemetry.entries["conways/size"];
                    if (size < 15) Telemetry.entries["conways/size"] += 1;
                    else if (size < 80) Telemetry.entries["conways/size"] += 5;
                    else if (size < 200) Telemetry.entries["conways/size"] += 10;
                    else Telemetry.entries["conways/size"] += 20;
                    Telemetry.entries["conways/size"] = Math.max(3, Math.min(300, Telemetry.entries["conways/size"]));
                } else if (key === "a") {
                    let size = Telemetry.entries["conways/interval"];
                    if (size < 15) Telemetry.entries["conways/interval"] -= 1;
                    else if (size < 80) Telemetry.entries["conways/interval"] -= 5;
                    else if (size < 200) Telemetry.entries["conways/interval"] -= 10;
                    else if (size < 1000) Telemetry.entries["conways/interval"] -= 20;
                    else Telemetry.entries["conways/interval"] -= 50;
                    Telemetry.entries["conways/interval"] = Math.max(0, Math.min(5000, Telemetry.entries["conways/interval"]));
                } else if (key === "d") {
                    let size = Telemetry.entries["conways/interval"];
                    if (size < 15) Telemetry.entries["conways/interval"] += 1;
                    else if (size < 80) Telemetry.entries["conways/interval"] += 5;
                    else if (size < 200) Telemetry.entries["conways/interval"] += 10;
                    else if (size < 1000) Telemetry.entries["conways/interval"] += 20;
                    else Telemetry.entries["conways/interval"] += 50;
                    Telemetry.entries["conways/interval"] = Math.max(0, Math.min(5000, Telemetry.entries["conways/interval"]));
                } else if (key === "1") {
                    Telemetry.entries["conways/paused"] = !Telemetry.entries["conways/paused"];
                } else if (key === "c") {
                    console.log("c")
                    if (Telemetry.entries["conways/paused"]) {
                        console.log("COPIED!")
                        let text = exportGrid();
                        navigator.clipboard.writeText(text);
                    }
                } else if (key === "v") {
                    console.log("v")
                    if (Telemetry.entries["conways/paused"]) {
                        console.log("PASTE")
                        let text = await navigator.clipboard.readText();
                        console.log(text);
                        console.log(text.length);
                        importGrid(text);
                    }
                } else if (key === "`") {
                    navigator.clipboard.writeText(seed + "");
                } else if (key === "b") {
                    if (Telemetry.entries["conways/paused"]) {
                        clearGrid();
                    }
                } else if (key === "w") {
                    Telemetry.entries["conways/autoReset"] = !Telemetry.entries["conways/autoReset"];
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);

        const newMouseEvents: MouseEvents = {
            click() {
                if (Telemetry.entries["conways/paused"]) {
                    if (MouseUtil.x() === undefined || MouseUtil.y() === undefined) return;
                    toggleAtMouse();
                }
            },
            move() {
               
            },
            hold() {
                
            },
            scroll() {},
        };
        setMouseEvents(
            newMouseEvents
        );
    } else if (currentBackgroundMode === BackgroundMode.Maze) {
        setSeed();
        makeMaze();
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key: string) {
                if (key === "b") {
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                    setMode("BFS");
                    console.log("BFS");
                } else if (key === "d") {
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                    setMode("DFS");
                    console.log("DFS");
                } else if (key === "1") {
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                    setMode("1-0");
                    console.log("1-0");
                } else if (key === "a") {
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                    setMode("A*");
                    console.log("A*");
                } else if (key === "r"){
                    setMazeSize(Telemetry.entries["maze/size"]);
                    if (isTraversingMaze === false) {
                        setSeed();
                        makeMaze();
                    }
                    isTraversingMaze = false;
                    putInitPointer();
                    clearVisited();
                    console.log("Reset Pointers");
                } else if (key === "`") {
                    navigator.clipboard.writeText(seed + "");
                } else if (key === "e") {
                    let curVal = Telemetry.entries["maze/interval"];
                    if (curVal < 10) Telemetry.entries["maze/interval"] += 1;
                    else if (curVal < 20) Telemetry.entries["maze/interval"] += 2;
                    else if (curVal < 50) Telemetry.entries["maze/interval"] += 5;
                    else if (curVal < 100) Telemetry.entries["maze/interval"] += 10;
                    else if (curVal < 200) Telemetry.entries["maze/interval"] += 20;
                    else if (curVal < 500) Telemetry.entries["maze/interval"] += 50;
                    else if (curVal < 1000) Telemetry.entries["maze/interval"] += 100;
                    else Telemetry.entries["maze/interval"] += 200;
                    Telemetry.entries["maze/interval"] = Math.min(250, Telemetry.entries["maze/interval"]);
                } else if (key === "q") {
                    let curVal = Telemetry.entries["maze/interval"];
                    if (curVal <= 10) Telemetry.entries["maze/interval"] -= 1;
                    else if (curVal <= 20) Telemetry.entries["maze/interval"] -= 2;
                    else if (curVal <= 50) Telemetry.entries["maze/interval"] -= 5;
                    else if (curVal <= 100) Telemetry.entries["maze/interval"] -= 10;
                    else if (curVal <= 200) Telemetry.entries["maze/interval"] -= 20;
                    else if (curVal <= 500) Telemetry.entries["maze/interval"] -= 50;
                    else if (curVal <= 1000) Telemetry.entries["maze/interval"] -= 100;
                    else Telemetry.entries["maze/interval"] -= 200;
                    Telemetry.entries["maze/interval"] = Math.max(0, Telemetry.entries["maze/interval"]);
                } else if (key === "w") {
                    let curVal = Telemetry.entries["maze/size"];
                    if (curVal < 10) Telemetry.entries["maze/size"] += 1;
                    else if (curVal < 20) Telemetry.entries["maze/size"] += 2;
                    else if (curVal < 50) Telemetry.entries["maze/size"] += 5;
                    else if (curVal < 100) Telemetry.entries["maze/size"] += 10;
                    else if (curVal < 200) Telemetry.entries["maze/size"] += 20;
                    else if (curVal < 500) Telemetry.entries["maze/size"] += 50;
                    else if (curVal < 1000) Telemetry.entries["maze/size"] += 100;
                    else Telemetry.entries["maze/size"] += 200;
                    Telemetry.entries["maze/size"] = Math.min(3000, Telemetry.entries["maze/size"]);
                } else if (key === "s") {
                    let curVal = Telemetry.entries["maze/size"];
                    if (curVal <= 10) Telemetry.entries["maze/size"] -= 1;
                    else if (curVal <= 20) Telemetry.entries["maze/size"] -= 2;
                    else if (curVal <= 50) Telemetry.entries["maze/size"] -= 5;
                    else if (curVal <= 100) Telemetry.entries["maze/size"] -= 10;
                    else if (curVal <= 200) Telemetry.entries["maze/size"] -= 20;
                    else if (curVal <= 500) Telemetry.entries["maze/size"] -= 50;
                    else if (curVal <= 1000) Telemetry.entries["maze/size"] -= 100;
                    else Telemetry.entries["maze/size"] -= 200;
                    Telemetry.entries["maze/size"] = Math.max(2, Telemetry.entries["maze/size"]);
                } else if (key === "c") {
                    setMazeSize(Telemetry.entries["maze/size"]);
                    if (isTraversingMaze === false) {
                        setSeed();
                        makeMaze(true);
                    }
                    isTraversingMaze = false;
                    putInitPointer();
                    clearVisited();
                    console.log("Reset Pointers");
                    console.log("visited empty: " + isVisitedEmpty());
                }
            },

            keyUp(key: string) {
            },
        }
        setKeyboardEvents(
            newKeyboardEvents
        );
        Icons.addMetric("Seed", () => seed + "");
        Icons.addMetric("Interval (ms)", () => Telemetry.entries["maze/interval"] + "");
        Icons.addMetric("Is Traversing", () => isTraversingMaze ? "Yes" : "No");
        Icons.addMetric("Size", () => Telemetry.entries["maze/size"]);
        Icons.addControl(
            Icons.getControl(
                Icons.getR(),
                "Reset Sim (1) / Redraw (2)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getC(),
                "Reset Sim (1) / Redraw WEIRD (2)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getB(),
                "Sim BFS"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getD(),
                "Sim DFS"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.get1(),
                "Sim 1-0 BFS"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getA(),
                "Sim A*"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getE(),
                "Interval +(x)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getQ(),
                "Interval -(x)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getW(),
                "Size +(x) (Redraw)"
            )
        )
        Icons.addControl(
            Icons.getControl(
                Icons.getS(),
                "Size -(x) (Redraw)"
            )
        )
    }
}

export function drawBackground(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, currentBackgroundMode: BackgroundMode) {
    Icons.updateMetrics();
    if (currentBackgroundMode === BackgroundMode.Primary) {
        canvas.style.background = getPrimaryColor();
    } else if (currentBackgroundMode === BackgroundMode.Secondary) {
        canvas.style.background = getSecondaryColor();
    } else if (currentBackgroundMode == BackgroundMode.Checkerboard) {
        const size: number = 100;
        const width: number = window.innerWidth;
        const height: number = window.innerHeight;
        let outerToggle: boolean = false;
        for (let i: number = 0; i < height; i+=size) {
            let innerToggle: boolean = outerToggle ? false : true;
            for (let j: number = 0; j < width; j+=size) {
                if (innerToggle) ctx.fillStyle = getPrimaryColor();
                else ctx.fillStyle = getSecondaryColor();
                innerToggle = !innerToggle;
                ctx.fillRect(j, i, size, size);
            }
            outerToggle = !outerToggle;
        }
    } else if (currentBackgroundMode === BackgroundMode.RandomDots) {
        backgroundManager.drawAll(getPrimaryColor(), getSecondaryColor());
    } else if (currentBackgroundMode === BackgroundMode.Particles) {
        backgroundManager.drawAll(getPrimaryColor(), getSecondaryColor());
    } else if (currentBackgroundMode === BackgroundMode.RandomConstellations) {
        backgroundManager.drawAllLines(getSecondaryColor());
        backgroundManager.drawAll(getPrimaryColor());
    } else if (currentBackgroundMode === BackgroundMode.ShimmeringStars) {
        backgroundManager.drawAll(getPrimaryColor(), getSecondaryColor());
    } else if (currentBackgroundMode === BackgroundMode.ParticleCollisions) {
        backgroundManager.drawAll(getPrimaryColor(), getSecondaryColor(), true);
    } else if (currentBackgroundMode === BackgroundMode.BFSIslands) {
        RNG.setSeed(seed);
        drawIslands();
    } else if (currentBackgroundMode === BackgroundMode.PerlinNoise) {
        drawRawPerlinGrid(perlinGrid);
    } else if (currentBackgroundMode === BackgroundMode.CaveCarving) {
        RNG.setSeed(seed);
        drawCaves();
    } else if (currentBackgroundMode === BackgroundMode.Map) {
        drawMap(perlinGrid);
    } else if (currentBackgroundMode === BackgroundMode.Mandelbrot) {
        ctx.putImageData(requestFrame(mandelbrotVars), 0, 0);
    } else if (currentBackgroundMode === BackgroundMode.Bridson) {
        drawPoints(bridsonPoints, 1, getPrimaryColor());
    } else if (currentBackgroundMode === BackgroundMode.Conways) {
        updateGridIfTime();
        drawGrid(canvas, ctx, getPrimaryColor(), getSecondaryColor());
    } else if (currentBackgroundMode === BackgroundMode.Maze) {
        RNG.setSeed(seed);
        drawMaze(canvas, ctx, getPrimaryColor(), getSecondaryColor());
        if (isTraversingMaze) {
            if (traverseIfTime()) {
                isTraversingMaze = false;
            }
        }
        console.log(isTraversingMaze);
    }
}