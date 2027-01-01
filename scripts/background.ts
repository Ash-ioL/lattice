import { BackgroundMode, ctx, getCtx, getParticleManager, CursorMode, currentCursorMode } from "./main.js";
import { ColorUtil, DrawUtil, MouseUtil, RandomUtil } from "./util.js";
import { getBackgroundColor, getColor, getPrimaryColor, getSecondaryColor } from "./input.js";
import Particle from "./components/Particle.js";
import ParticleManager from "./components/ParticleManager.js";
import { getPerlinGrid, drawMap, drawCaves, drawIslands, drawRawPerlinGrid } from "./algorithms/perlin.js";
import { RNG } from "./util.js";
import type { KeyboardEvents, MouseEvents } from "./events.js";
import { resetKeyboardEvents1, resetMouseEvents2, setKeyboardEvents, setMouseEvents, setMouseEvents2 } from "./events.js";
import { requestFrame, type BrotVars } from "./algorithms/mandelbrot.js";
import { drawPoints, getPoints } from "./algorithms/poissonDiskSampling.js";
import { drawGrid, updateGridIfTime, initGrid, exportGrid, importGrid, clearGrid, toggleAtMouse } from "./algorithms/conways.js";
import { drawMaze, makeMaze, clearVisited, setMode, traverseIfTime, putInitPointer, setMazeSize, getMode } from "./algorithms/maze.js";
import type { MazeBox } from "./components/MazeBox.js";
import { Icons } from "./components/Icons.js";
import { Telemetry } from "./telemetryManager.js";
import { Notifications } from "./notifications.js";
import { CircMaze } from "./algorithms/circularMaze.js";    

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
let circMaze = new CircMaze();

export function updateInputSeed(seed: number) {
    inputSeed = seed;
}

function setSeed() {
    seed = inputSeed === -1 ? Math.floor(Math.random() * 2147483647) : inputSeed;
    RNG.setSeed(seed);
}
function copySeed() {
    navigator.clipboard.writeText(seed+"").then(() => {
        Notifications.notify(`Copied seed: ${seed} to clipboard`, 2000, "darkgreen");
    }, (e) => {
        Notifications.notify(`Copy no work: ${e}`, 2000, "darkred");
    });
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
    octaves = 4;
    setSeed();

    if (currentBackgroundMode === BackgroundMode.Particles || currentBackgroundMode === BackgroundMode.RandomConstellations || currentBackgroundMode === BackgroundMode.RandomDots || currentBackgroundMode === BackgroundMode.ShimmeringStars || currentBackgroundMode === BackgroundMode.ParticleCollisions) {
        if (currentBackgroundMode === BackgroundMode.RandomConstellations) initConstellations();
        else if (currentBackgroundMode === BackgroundMode.RandomDots) initRandomDots();
        else if (currentBackgroundMode === BackgroundMode.ShimmeringStars) initShimmeringStars();
        else if (currentBackgroundMode === BackgroundMode.ParticleCollisions) initParticleCollisions();
        else if (currentBackgroundMode === BackgroundMode.Particles) initParticles();

        Icons.addBackgroundMetric("Seed", () => seed + "")
        Icons.addBackgroundMetric("# Circles", () => numCircles+"");
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getE(),
                "# Circles +(x) (Redraw)"
            )
        )
        Icons.addBackgroundControl(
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
                    copySeed();
                }
                else if (key === "e") {
                    if (numCircles === 5000) return;
                    Notifications.notify(`Increasing number of circles to ${numCircles}`, 2000, "darkviolet");
                    if (numCircles > 1000) numCircles += 100;
                    else if (numCircles > 100) numCircles += 50;
                    else if (numCircles > 10) numCircles += 10;
                    else numCircles += 1;
                    numCircles = Math.min(5000, numCircles);
                }
                else if (key === "q") {
                    if (numCircles === 1) return;
                    Notifications.notify(`Decreasing number of circles to ${numCircles}`, 2000, "darkviolet");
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
        Icons.addBackgroundMetric("Seed", () => seed + "");
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addBackgroundControl(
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
                    Notifications.notify("Resetting!", 2000, "black");
                }
                else if (key === "`") {
                    copySeed();
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
    } else if (currentBackgroundMode === BackgroundMode.PerlinNoise || currentBackgroundMode === BackgroundMode.Map) {
        perlinGrid = getPerlinGrid(4);
        Icons.addBackgroundMetric("Seed", () => seed + "");
        Icons.addBackgroundMetric("Octaves", () => octaves + "");
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getE(),
                "Octaves +1 (Redraw)"
            )
        )
        Icons.addBackgroundControl(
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
                    Notifications.notify("Resetting!", 2000, "black");
                } else if (key === "e") {
                    if (octaves === 10) return;
                    octaves += 1
                    octaves = Math.min(10, octaves);
                    Notifications.notify(`Increasing octaves to ${octaves}`, 2000, "darkviolet");
                } else if (key === "q") {
                    if (octaves === 1) return;
                    octaves -= 1
                    octaves = Math.max(1, octaves);
                    Notifications.notify(`Decreasing octaves to ${octaves}`, 2000, "darkviolet");
                } else if (key === "`") {
                    copySeed();
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
    } else if (currentBackgroundMode === BackgroundMode.CaveCarving) {
        Icons.addBackgroundMetric("Seed", () => seed + "");
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addBackgroundControl(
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
                    Notifications.notify("Resetting!", 2000, "black");
                }
                else if (key === "`") {
                    copySeed();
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
                    Notifications.notify("Resetting!", 2000, "black");
                }
            },
            keyUp(key: string) {
            }
        }
        setKeyboardEvents(
            newKeyboardEvents
        );
        Icons.addBackgroundMetric("Zoom", () => mandelbrotVars.zoom.toExponential(2) + "");
        Icons.addBackgroundMetric("X", () => mandelbrotVars.center[0]?.toExponential(2) + "");
        Icons.addBackgroundMetric("Y", () => mandelbrotVars.center[1]?.toExponential(2) + "");
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getW(),
                "Up"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getA(),
                "Left"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getS(),
                "Down"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getD(),
                "Right"
            )
        )
    } else if (currentBackgroundMode === BackgroundMode.Bridson) {
        setSeed();
        RNG.setSeed(seed);
        bridsonPoints = getPoints();
        Icons.addBackgroundMetric("Seed", () => seed + "");
        Icons.addBackgroundMetric("Dot Frequency", () => Telemetry.entries["bridson/grid-size"] + "");
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getE(),
                "Grid Size +(x) (Redraw)"
            )
        )
        Icons.addBackgroundControl(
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
                    Notifications.notify("Resetting!", 2000, "black");
                }
                else if (key === "`") {
                    copySeed();
                } else if (key === "e") {
                    if (Telemetry.entries["bridson/grid-size"] === 500) return;
                    let curVal = Telemetry.entries["bridson/grid-size"];
                    if (curVal < 15) Telemetry.entries["bridson/grid-size"] += 1;
                    else if (curVal < 80) Telemetry.entries["bridson/grid-size"] += 5;
                    else if (curVal < 200) Telemetry.entries["bridson/grid-size"] += 10;
                    else if (curVal < 500) Telemetry.entries["bridson/grid-size"] += 20;
                    Telemetry.entries["bridson/grid-size"] = Math.min(500, Telemetry.entries["bridson/grid-size"]);
                    Notifications.notify(`Increasing grid size to ${Telemetry.entries["bridson/grid-size"]}`, 2000, "darkviolet");
                } else if (key === "q") {
                    if (Telemetry.entries["bridson/grid-size"] === 2) return;
                    let curVal = Telemetry.entries["bridson/grid-size"];
                    if (curVal > 200) Telemetry.entries["bridson/grid-size"] -= 10;
                    else if (curVal > 80) Telemetry.entries["bridson/grid-size"] -= 5;
                    else if (curVal > 15) Telemetry.entries["bridson/grid-size"] -= 2;
                    else Telemetry.entries["bridson/grid-size"] -= 1;
                    Telemetry.entries["bridson/grid-size"] = Math.max(2, Telemetry.entries["bridson/grid-size"]);
                    Notifications.notify(`Decreasing grid size to ${Telemetry.entries["bridson/grid-size"]}`, 2000, "darkviolet");
                }
            },
            keyUp(key) {
            }
        }
        setKeyboardEvents(newKeyboardEvents);
    } else if (currentBackgroundMode === BackgroundMode.Conways) {
        setSeed();
        Icons.addBackgroundMetric("Seed", () => seed + "");
        Icons.addBackgroundMetric("Rows", () => Telemetry.entries["conways/size"] + "");
        Icons.addBackgroundMetric("Interval (ms)", () => Telemetry.entries["conways/interval"] + "");
        Icons.addBackgroundMetric("Paused", () => Telemetry.entries["conways/paused"] ? "Yes" : "No");
        Icons.addBackgroundMetric("Auto Reset", () => Telemetry.entries["conways/autoReset"] ? "Yes" : "No");
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getR(),
                "Redraw"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getE(),
                "Rows +(x) (Redraw)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getQ(),
                "Rows -(x) (Redraw)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getA(),
                "Interval -(x)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getD(),
                "Interval +(x)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.get1(),
                "Pause/Resume"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getLClick(),
                "Toggle Cell (Paused & Cursor=Pointer)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getC(),
                "Copy Grid (Paused)"
            )
        );
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getV(),
                "Paste Grid (Paused)"
            )
        );
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getB(),
                "Clear Grid (Paused)"
            )
        );
        Icons.addBackgroundControl(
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
                    Notifications.notify("Resetting!", 2000, "black");
                } else if (key === "q") {
                    let size = Telemetry.entries["conways/size"];
                    if (size === 3) return;
                    if (size < 15 && size > 2) Telemetry.entries["conways/size"] -= 1;
                    else if (size < 80) Telemetry.entries["conways/size"] -= 5;
                    else if (size < 200) Telemetry.entries["conways/size"] -= 10;
                    else Telemetry.entries["conways/size"] -= 20;
                    Telemetry.entries["conways/size"] = Math.max(3, Telemetry.entries["conways/size"]);
                    Notifications.notify(`Decreasing grid size to ${Telemetry.entries["conways/size"]}`, 2000, "darkviolet");
                } else if (key === "e") {
                    let size = Telemetry.entries["conways/size"];
                    if (size === 300) return;
                    if (size < 15) Telemetry.entries["conways/size"] += 1;
                    else if (size < 80) Telemetry.entries["conways/size"] += 5;
                    else if (size < 200) Telemetry.entries["conways/size"] += 10;
                    else Telemetry.entries["conways/size"] += 20;
                    Telemetry.entries["conways/size"] = Math.min(300, Telemetry.entries["conways/size"]);
                    Notifications.notify(`Increasing grid size to ${Telemetry.entries["conways/size"]}`, 2000, "darkviolet");
                } else if (key === "a") {
                    let size = Telemetry.entries["conways/interval"];
                    if (size === 0) return;
                    if (size < 15) Telemetry.entries["conways/interval"] -= 1;
                    else if (size < 80) Telemetry.entries["conways/interval"] -= 5;
                    else if (size < 200) Telemetry.entries["conways/interval"] -= 10;
                    else if (size < 1000) Telemetry.entries["conways/interval"] -= 20;
                    else Telemetry.entries["conways/interval"] -= 50;
                    Telemetry.entries["conways/interval"] = Math.max(0, Math.min(5000, Telemetry.entries["conways/interval"]));
                    Notifications.notify(`Decreasing interval to ${Telemetry.entries["conways/interval"]}`, 2000, "darkviolet");
                } else if (key === "d") {
                    let size = Telemetry.entries["conways/interval"];
                    if (size === 5000) return;
                    if (size < 15) Telemetry.entries["conways/interval"] += 1;
                    else if (size < 80) Telemetry.entries["conways/interval"] += 5;
                    else if (size < 200) Telemetry.entries["conways/interval"] += 10;
                    else if (size < 1000) Telemetry.entries["conways/interval"] += 20;
                    else Telemetry.entries["conways/interval"] += 50;
                    Telemetry.entries["conways/interval"] = Math.max(0, Math.min(5000, Telemetry.entries["conways/interval"]));
                    Notifications.notify(`Increasing interval to ${Telemetry.entries["conways/interval"]}`, 2000, "darkviolet");
                } else if (key === "1") {
                    Telemetry.entries["conways/paused"] = !Telemetry.entries["conways/paused"];
                    if (Telemetry.entries["conways/paused"]) {
                        Notifications.notify("Paused!", 2000, "teal");
                    } else {
                        Notifications.notify("Unpaused!", 2000, "teal");
                    }
                } else if (key === "c") {
                    if (Telemetry.entries["conways/paused"]) {
                        let text = exportGrid();
                        navigator.clipboard.writeText(text).then(() => {
                            Notifications.notify(`Copied grid to clipboard`, 2000, "darkgreen");
                        }, (e) => {
                            Notifications.notify(`Copy no work: ${e}`, 2000, "darkred");
                        });
                    }
                } else if (key === "v") {
                    if (Telemetry.entries["conways/paused"]) {
                        let text = await navigator.clipboard.readText();
                        let s = importGrid(text);
                        if (!s) {
                            Notifications.notify(`Failed to import grid from clipboard`, 2000, "darkred");
                        } else {
                            Notifications.notify(`Imported grid from clipboard`, 2000, "darkgreen");
                        }
                    }
                } else if (key === "`") {
                    copySeed();
                } else if (key === "b") {
                    if (Telemetry.entries["conways/paused"]) {
                        clearGrid();
                    }
                    Notifications.notify("Cleared grid!", 2000, "teal");
                } else if (key === "w") {
                    Telemetry.entries["conways/autoReset"] = !Telemetry.entries["conways/autoReset"];
                    Notifications.notify(`Auto Reset: ${Telemetry.entries["conways/autoReset"] ? "On" : "Off"}`, 2000, "teal");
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
                    if (currentCursorMode === CursorMode.None) {
                        toggleAtMouse();
                    }
                }
            },
            move() {
               
            },
            hold() {
                
            },
            scroll() {},
        };
        setMouseEvents2(
            newMouseEvents
        );
    } else if (currentBackgroundMode === BackgroundMode.Maze) {
        setSeed();
        makeMaze();
        clearVisited();
        putInitPointer();
        isTraversingMaze = false;
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key: string) {
                if (key === "b") {
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                    setMode("BFS");
                } else if (key === "d") {
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                    setMode("DFS");
                } else if (key === "1") {
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                    setMode("1-0");
                } else if (key === "a") {
                    setMode("A*");
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                } else if (key === "g") {
                    setMode("GBFS");
                    clearVisited();
                    putInitPointer();
                    isTraversingMaze = true;
                } else if (key === "r"){
                    setMazeSize(Telemetry.entries["maze/size"]);
                    if (isTraversingMaze === false) {
                        setSeed();
                        makeMaze();
                        Notifications.notify("Resetting Animation!", 2000, "black");
                        return;
                    }
                    isTraversingMaze = false;
                    putInitPointer();
                    clearVisited();
                    Notifications.notify("Resetting Maze to Default Maze!", 2000, "black");
                } else if (key === "`") {
                    copySeed();
                } else if (key === "e") {
                    let curVal = Telemetry.entries["maze/interval"];
                    if (curVal === 250) return;
                    if (curVal < 10) Telemetry.entries["maze/interval"] += 1;
                    else if (curVal < 20) Telemetry.entries["maze/interval"] += 2;
                    else if (curVal < 50) Telemetry.entries["maze/interval"] += 5;
                    else if (curVal < 100) Telemetry.entries["maze/interval"] += 10;
                    else if (curVal < 200) Telemetry.entries["maze/interval"] += 20;
                    else if (curVal < 500) Telemetry.entries["maze/interval"] += 50;
                    else if (curVal < 1000) Telemetry.entries["maze/interval"] += 100;
                    else Telemetry.entries["maze/interval"] += 200;
                    Telemetry.entries["maze/interval"] = Math.min(250, Telemetry.entries["maze/interval"]);
                    Notifications.notify("Increasing animation interval to " + Telemetry.entries["maze/interval"], 2000, "darkviolet");
                } else if (key === "q") {
                    if (Telemetry.entries["maze/interval"] === 0) return;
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
                    Notifications.notify("Decreasing animation interval to " + Telemetry.entries["maze/interval"], 2000, "darkviolet");
                } else if (key === "w") {
                    let curVal = Telemetry.entries["maze/size"];
                    if (curVal === 3000) return;
                    if (curVal < 10) Telemetry.entries["maze/size"] += 1;
                    else if (curVal < 20) Telemetry.entries["maze/size"] += 2;
                    else if (curVal < 50) Telemetry.entries["maze/size"] += 5;
                    else if (curVal < 100) Telemetry.entries["maze/size"] += 10;
                    else if (curVal < 200) Telemetry.entries["maze/size"] += 20;
                    else if (curVal < 500) Telemetry.entries["maze/size"] += 50;
                    else if (curVal < 1000) Telemetry.entries["maze/size"] += 100;
                    else Telemetry.entries["maze/size"] += 200;
                    Telemetry.entries["maze/size"] = Math.min(3000, Telemetry.entries["maze/size"]);
                    Notifications.notify("Increasing maze size to " + Telemetry.entries["maze/size"], 2000, "darkviolet");
                } else if (key === "s") {
                    let curVal = Telemetry.entries["maze/size"];
                    if (curVal === 2) return;
                    if (curVal <= 10) Telemetry.entries["maze/size"] -= 1;
                    else if (curVal <= 20) Telemetry.entries["maze/size"] -= 2;
                    else if (curVal <= 50) Telemetry.entries["maze/size"] -= 5;
                    else if (curVal <= 100) Telemetry.entries["maze/size"] -= 10;
                    else if (curVal <= 200) Telemetry.entries["maze/size"] -= 20;
                    else if (curVal <= 500) Telemetry.entries["maze/size"] -= 50;
                    else if (curVal <= 1000) Telemetry.entries["maze/size"] -= 100;
                    else Telemetry.entries["maze/size"] -= 200;
                    Telemetry.entries["maze/size"] = Math.max(2, Telemetry.entries["maze/size"]);
                    Notifications.notify("Decreasing maze size to " + Telemetry.entries["maze/size"], 2000, "darkviolet");
                } else if (key === "c") {
                    setMazeSize(Telemetry.entries["maze/size"]);
                    if (isTraversingMaze === false) {
                        setSeed();
                        Notifications.notify("Resetting Animation!", 2000, "black");
                        makeMaze(true);
                        return;
                    }
                    isTraversingMaze = false;
                    putInitPointer();
                    clearVisited();
                    Notifications.notify("Resetting Maze to Weird Maze!", 2000, "black");
                }
            },
            keyUp(key: string) {
            },
        }
        setKeyboardEvents(
            newKeyboardEvents
        );
        Icons.addBackgroundMetric("Seed", () => seed + "");
        Icons.addBackgroundMetric("Interval (ms)", () => Telemetry.entries["maze/interval"] + "");
        Icons.addBackgroundMetric("Is Traversing", () => isTraversingMaze ? "Yes" : "No");
        Icons.addBackgroundMetric("Size", () => Telemetry.entries["maze/size"]);
        Icons.addBackgroundMetric("Search Mode", () => getMode());
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getR(),
                "Reset Sim (1) / Redraw (2)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getC(),
                "Reset Sim (1) / Redraw WEIRD (2)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getB(),
                "Sim BFS"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getD(),
                "Sim DFS"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.get1(),
                "Sim 1-0 BFS"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getA(),
                "Sim A*"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getG(),
                "Sim GBFS"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getE(),
                "Interval +(x)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getQ(),
                "Interval -(x)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getW(),
                "Size +(x) (Redraw)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getS(),
                "Size -(x) (Redraw)"
            )
        )
    } else if (currentBackgroundMode === BackgroundMode.CircularMaze) {
        setSeed();
        circMaze.makeMaze(Telemetry.entries["circ-maze/levels"]);
        circMaze.clearPathStuff();
        isTraversingMaze = false;
        const newKeyboardEvents: KeyboardEvents = {
            keyHold(keys: Record<string, boolean | undefined>) {
            },
            keyDown(key: string) {
                if (key === "b") {
                    circMaze.clearPathStuff();
                    isTraversingMaze = true;
                    circMaze.setMode("BFS");
                } else if (key === "d") {
                    circMaze.clearPathStuff();
                    isTraversingMaze = true;
                    circMaze.setMode("DFS");
                } else if (key === "1") {
                    circMaze.clearPathStuff();
                    isTraversingMaze = true;
                    circMaze.setMode("1-0");
                } else if (key === "a") {
                    circMaze.setMode("A*");
                    circMaze.clearPathStuff();
                    isTraversingMaze = true;
                } else if (key === "g") {
                    circMaze.setMode("GBFS");
                    circMaze.clearPathStuff();
                    isTraversingMaze = true;
                } else if (key === "r"){
                    setMazeSize(Telemetry.entries["maze/size"]);
                    if (isTraversingMaze === false) {
                        setSeed();
                        circMaze.makeMaze(Telemetry.entries["circ-maze/levels"]);
                        Notifications.notify("Resetting Animation!", 2000, "black");
                        return;
                    }
                    isTraversingMaze = false;
                    circMaze.clearPathStuff();
                    Notifications.notify("Resetting Maze to Default Maze!", 2000, "black");
                } else if (key === "`") {
                    copySeed();
                } else if (key === "e") {
                    let curVal = Telemetry.entries["circ-maze/interval"];
                    if (curVal === 250) return;
                    if (curVal < 10) Telemetry.entries["circ-maze/interval"] += 1;
                    else if (curVal < 20) Telemetry.entries["circ-maze/interval"] += 2;
                    else if (curVal < 50) Telemetry.entries["circ-maze/interval"] += 5;
                    else if (curVal < 100) Telemetry.entries["circ-maze/interval"] += 10;
                    else if (curVal < 200) Telemetry.entries["circ-maze/interval"] += 20;
                    else if (curVal < 500) Telemetry.entries["circ-maze/interval"] += 50;
                    else if (curVal < 1000) Telemetry.entries["circ-maze/interval"] += 100;
                    else Telemetry.entries["circ-maze/interval"] += 200;
                    Telemetry.entries["circ-maze/interval"] = Math.min(250, Telemetry.entries["circ-maze/interval"]);
                    Notifications.notify("Increasing animation interval to " + Telemetry.entries["circ-maze/interval"], 2000, "darkviolet");
                } else if (key === "q") {
                    if (Telemetry.entries["circ-maze/interval"] === 0) return;
                    let curVal = Telemetry.entries["circ-maze/interval"];
                    if (curVal <= 10) Telemetry.entries["circ-maze/interval"] -= 1;
                    else if (curVal <= 20) Telemetry.entries["circ-maze/interval"] -= 2;
                    else if (curVal <= 50) Telemetry.entries["circ-maze/interval"] -= 5;
                    else if (curVal <= 100) Telemetry.entries["circ-maze/interval"] -= 10;
                    else if (curVal <= 200) Telemetry.entries["circ-maze/interval"] -= 20;
                    else if (curVal <= 500) Telemetry.entries["circ-maze/interval"] -= 50;
                    else if (curVal <= 1000) Telemetry.entries["circ-maze/interval"] -= 100;
                    else Telemetry.entries["circ-maze/interval"] -= 200;
                    Telemetry.entries["circ-maze/interval"] = Math.max(0, Telemetry.entries["circ-maze/interval"]);
                    Notifications.notify("Decreasing animation interval to " + Telemetry.entries["circ-maze/interval"], 2000, "darkviolet");
                } else if (key === "w") {
                    let curVal = Telemetry.entries["circ-maze/levels"];
                    if (curVal === 3000) return;
                    if (curVal < 10) Telemetry.entries["circ-maze/levels"] += 1;
                    else if (curVal < 20) Telemetry.entries["circ-maze/levels"] += 2;
                    else if (curVal < 50) Telemetry.entries["circ-maze/levels"] += 5;
                    else if (curVal < 100) Telemetry.entries["circ-maze/levels"] += 10;
                    else if (curVal < 200) Telemetry.entries["circ-maze/levels"] += 20;
                    else if (curVal < 500) Telemetry.entries["circ-maze/levels"] += 50;
                    else if (curVal < 1000) Telemetry.entries["circ-maze/levels"] += 100;
                    else Telemetry.entries["circ-maze/levels"] += 200;
                    Telemetry.entries["circ-maze/levels"] = Math.min(20, Telemetry.entries["circ-maze/levels"]);
                    Notifications.notify("Increasing maze size to " + Telemetry.entries["circ-maze/levels"], 2000, "darkviolet");
                } else if (key === "s") {
                    let curVal = Telemetry.entries["circ-maze/levels"];
                    if (curVal === 2) return;
                    if (curVal <= 10) Telemetry.entries["circ-maze/levels"] -= 1;
                    else if (curVal <= 20) Telemetry.entries["circ-maze/levels"] -= 2;
                    else if (curVal <= 50) Telemetry.entries["circ-maze/levels"] -= 5;
                    else if (curVal <= 100) Telemetry.entries["circ-maze/levels"] -= 10;
                    else if (curVal <= 200) Telemetry.entries["circ-maze/levels"] -= 20;
                    else if (curVal <= 500) Telemetry.entries["circ-maze/levels"] -= 50;
                    else if (curVal <= 1000) Telemetry.entries["circ-maze/levels"] -= 100;
                    else Telemetry.entries["circ-maze/levels"] -= 200;
                    Telemetry.entries["circ-maze/levels"] = Math.max(2, Telemetry.entries["circ-maze/levels"]);
                    Notifications.notify("Decreasing maze size to " + Telemetry.entries["circ-maze/levels"], 2000, "darkviolet");
                }
            },
            keyUp(key: string) {
            },
        }
        setKeyboardEvents(
            newKeyboardEvents
        );
        Icons.addBackgroundMetric("Seed", () => seed + "");
        Icons.addBackgroundMetric("Interval (ms)", () => Telemetry.entries["circ-maze/interval"] + "");
        Icons.addBackgroundMetric("Is Traversing", () => isTraversingMaze ? "Yes" : "No");
        Icons.addBackgroundMetric("Levels", () => Telemetry.entries["circ-maze/levels"]);
        Icons.addBackgroundMetric("Search Mode", () => circMaze.getMode());
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getR(),
                "Reset Sim (1) / Redraw (2)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getBackTick(),
                "Copy Seed"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getB(),
                "Sim BFS"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getD(),
                "Sim DFS"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.get1(),
                "Sim 1-0 BFS"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getA(),
                "Sim A*"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getG(),
                "Sim GBFS"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getE(),
                "Interval +(x)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getQ(),
                "Interval -(x)"
            )
        )
        Icons.addBackgroundControl(
            Icons.getControl(
                Icons.getW(),
                "Size +(x) (Redraw)"
            )
        )
        Icons.addBackgroundControl(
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
    } else if (currentBackgroundMode === BackgroundMode.CircularMaze) {
        RNG.setSeed(seed);
        circMaze.draw(ctx, getPrimaryColor(), getSecondaryColor());
        if (isTraversingMaze) {
            if (circMaze.traverseIfTime()) {
                isTraversingMaze = false;
            }
        }
    }
}