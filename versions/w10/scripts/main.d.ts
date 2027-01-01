import ParticleManager from "./components/ParticleManager.js";
export declare const canvas: HTMLCanvasElement;
export declare const ctx: CanvasRenderingContext2D;
declare enum CursorMode {
    None = "none",
    Paintbrush = "paintbrush",
    Flashlight = "flashlight",
    Expel = "expel",
    SlowDrift = "slow-drift",
    Constellations = "constellations",
    Mirror = "mirror"
}
declare enum BackgroundMode {
    None = "none",
    Primary = "primary",
    Secondary = "secondary",
    Checkerboard = "checkerboard",
    RandomDots = "random-dots",
    Particles = "particles",
    RandomConstellations = "random-constellations",
    ShimmeringStars = "shimmering-stars",
    ParticleCollisions = "particle-collisions",
    BFSIslands = "bfs-islands",
    PerlinNoise = "perlin-noise",
    CaveCarving = "cave-carving",
    Map = "map",
    Bridson = "bridson",
    Mandelbrot = "mandelbrot",
    Conways = "conways",
    Maze = "maze",
    CircularMaze = "circular-maze"
}
export declare let currentCursorMode: CursorMode;
export declare let currentBackgroundMode: BackgroundMode;
export declare function setCurrentModes(cursorMode: CursorMode, backgroundMode: BackgroundMode): void;
export declare function resetBackground(): void;
export declare function getParticleManager(): ParticleManager;
export declare function getCtx(): CanvasRenderingContext2D;
export { BackgroundMode, CursorMode };
//# sourceMappingURL=main.d.ts.map