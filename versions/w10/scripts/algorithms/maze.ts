// DFS Maze Generation

import { Deque } from "../components/Deque.js";
import { MaxHeap } from "../components/MaxHeap.js";
import type { Key } from "../components/MaxHeap.js";
import { MazeBox } from "../components/MazeBox.js";
import type { Supplier } from "../components/Supplier.js";
import { Notifications } from "../notifications.js";
import { Telemetry } from "../telemetryManager.js";
import { RNG } from "../util.js";

// Perfect Maze - Every point has exactly one path tha tcan be reached form any other point, no loops

// grid full of wall

// random unvisited cell
// go to celll,
// mark visited
// backtrack if no univisited
// repeat untill all cells are visited

let mode = "DFS";
let mazeHeight = Telemetry.entries["maze/size"];
let boxSize = window.innerHeight/ mazeHeight
let mazeWidth = Math.max(1, Math.floor(window.innerWidth*0.8 / boxSize));


export function setMazeSize(size: number) {
    mazeHeight = size;
    boxSize = window.innerHeight / size;
    mazeWidth = Math.max(1, Math.floor(window.innerWidth*0.8 / boxSize));
}
let prevTime = -1;

const grid: Array<Array<MazeBox>> = [];
const visited: Array<Array<boolean>> = [];
const gScore: Array<Array<number>> = [];
const from: Array<Array<number>> = []
const pointers: Deque<number> = new Deque<number>();

let key: Key = {
    get(num: number) {
        const i = Math.floor(num / mazeWidth);
        const j = num % mazeWidth;
        return -(
            ((mazeHeight - i - 1) + 
            (mazeWidth - j - 1)) +
            (gScore[i]![j]!)
        );
    }
}

const keySupplier: Supplier<Key> = () => key;

const pQueue: MaxHeap = new MaxHeap(null, keySupplier);

function expandIdx(i: number) {
    return [Math.floor(i / mazeWidth), i % mazeWidth];
}

function compressIdx(i: number, j: number) {
    return i * mazeWidth + j;
}

function makeMaze(weird: boolean = false): Array<Array<MazeBox>> {
    grid.length = 0;
    visited.length = 0;
    gScore.length = 0;
    from.length = 0;
    for (let i = 0; i < mazeHeight; i++) {
        grid.push([]);
        visited.push([]);
        gScore.push([]);
        from.push([]);
        for (let j = 0; j < mazeWidth; j++) {
            grid[i]!.push(new MazeBox(true, true));
            visited[i]!.push(false);
            gScore[i]!.push(Infinity);
            from[i]!.push(-1);
        }
    }
    if (weird) carveWeirdMaze(...randPoint());
    else dfs(...randPoint());
    clearVisited();
    return grid;
}

function clearVisited() {
    for (let i = 0; i < mazeHeight; i++) {
        for (let j = 0; j < mazeWidth; j++) {
            visited[i]![j]! = false;
            gScore[i]![j]! = Infinity;
            from[i]![j]! = -1;
        }
    }
}

function putInitPointer() {
    pointers.clear();
    pQueue.clear();

    visited[0]![0]! = true;
    gScore[0]![0]! = 0;

    pQueue.push(0);
    pointers.push(0);
}

function randPoint(): [number, number] {
    const x = Math.floor(RNG.getRandom() * mazeWidth);
    const y = Math.floor(RNG.getRandom() * mazeHeight);
    return [y, x];
}

function dfs(si: number, sj: number) {
    const stack: number[] = [];
    stack.push(compressIdx(si, sj));
    visited[si]![sj]! = true;

    while (stack.length > 0) {
        const idx = stack[stack.length - 1]!;   
        const [i, j] = expandIdx(idx);

        const directions = [
            [0, 1],
            [1, 0],
            [0, -1],
            [-1, 0],
        ];

        for (let k = directions.length - 1; k > 0; k--) {
            const l = Math.floor(RNG.getRandom() * (k + 1));
            [directions[k], directions[l]] = [directions[l]!, directions[k]!];
        }

        let moved = false;
        for (const [di, dj] of directions) {
            const ni = i! + di!;
            const nj = j! + dj!;
            if (ni >= 0 && ni < mazeHeight && nj >= 0 && nj < mazeWidth && !visited[ni]![nj]!) {
                visited[ni]![nj]! = true;
                if (di === 0 && dj === 1) {
                    grid[i!]![j! + 1]!.left = false;
                } else if (di === 1 && dj === 0) {
                    grid[i! + 1]![j!]!.top = false;
                } else if (di === 0 && dj === -1) {
                    grid[i!]![j!]!.left = false;
                } else if (di === -1 && dj === 0) {
                    grid[i!]![j!]!.top = false;
                }
                stack.push(compressIdx(ni, nj));
                moved = true;
                break;                          
            }
        }

        if (!moved) stack.pop();                
    }
}

function carveWeirdMaze(i: number, j: number) {
    let stack: number[] = [];
    stack.push(compressIdx(i, j));

    while (stack.length > 0) {
        const idx = stack.pop()!;
        const [i, j] = expandIdx(idx);
        visited[i!]![j!]! = true;


        const directions = [
            [0, 1], 
            [1, 0], 
            [0, -1],
            [-1, 0],
        ];

        for (let k = directions.length - 1; k > 0; k--) {
            const l = Math.floor(RNG.getRandom() * (k + 1));
            [directions[k], directions[l]] = [directions[l]!, directions[k]!];
        }

        for (const [di, dj] of directions) {
            const ni = i! + di!;
            const nj = j! + dj!;
            if (ni >= 0 && ni < mazeHeight && nj >= 0 && nj < mazeWidth && !visited[ni]![nj]!) {
                visited[ni]![nj]! = true;
                if (di === 0 && dj === 1) {
                    grid[i!]![j!+1]!.left = false;
                } else if (di === 1 && dj === 0) {
                    grid[i!+1]![j!]!.top = false;
                } else if (di === 0 && dj === -1) {
                    grid[i!]![j!]!.left = false;
                } else if (di === -1 && dj === 0) {
                    grid[i!]![j!]!.top = false;
                }
                stack.push(compressIdx(ni, nj));
            }
        }
    }
}

export function isVisitedEmpty(): boolean {
    for (let i = 0; i < mazeHeight; i++) {
        for (let j = 0; j < mazeWidth; j++) {
            if (!visited[i]![j]!) return false;
        }
    }
    return true;
}

function findEnd(): boolean {
    let idx: number;
    if (mode !== "A*" && mode !== "GBFS") {
        if (pointers.isEmpty()) return true;
        idx = pointers.pop()!;
    } else {
        if (pQueue.size() === 0) return true;
        idx = pQueue.pop()!;
    }
    const [i, j] = expandIdx(idx);
    const directions = [
        [0, 1],
        [1, 0], 
        [0, -1],
        [-1, 0],
    ];
    let idx2 = 0; // from 0 = left from 1 = top from 2 = right from 3 = bottom
    for (const [di, dj] of directions) {
        const ni = i! + di!;
        const nj = j! + dj!;
        
        if (ni >= 0 && ni < mazeHeight && nj >= 0 && nj < mazeWidth && !visited[ni]![nj]!) {
            if (
                (j!+1 < mazeWidth && di === 0 && dj === 1 && !grid[i!]![j!+1]!.left) ||
                (i!+1 < mazeHeight && di === 1 && dj === 0 && !grid[i!+1]![j!]!.top) ||
                (di === 0 && dj === -1 && !grid[i!]![j!]!.left) ||
                (di === -1 && dj === 0 && !grid[i!]![j!]!.top)
            ) {
                if (ni === mazeHeight - 1 && nj === mazeWidth - 1) {
                    gScore[ni]![nj]! = gScore[i!]![j!]! + 1;
                    visited[ni]![nj]! = true;
                    from[ni]![nj] = idx2;
                    return true;
                }
                visited[ni]![nj]! = true;
                gScore[ni]![nj]! = gScore[i!]![j!]! + 1;

                from[ni]![nj]! = idx2;
                if (mode === "DFS") {
                    pointers.push(compressIdx(ni, nj));
                } else if (mode === "BFS") {
                    pointers.pushleft(compressIdx(ni, nj));
                } else if (mode === "1-0") {
                    if (di === 1 || dj === 1) {
                        pointers.push(compressIdx(ni, nj));
                    } else {
                        pointers.pushleft(compressIdx(ni, nj));
                    }
                } else if (mode === "A*" || mode === "GBFS") { 
                    pQueue.push(compressIdx(ni, nj));
                }
            }
        }
        idx2++;
    }
    return false;
}

function traverseIfTime() {
    const currentTime = performance.now();
    if (currentTime - prevTime >= Telemetry.entries["maze/interval"]) {
        prevTime = currentTime;
        return findEnd();
    }
    return false;
}

function drawMaze(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, primaryColor = "white", secondaryColor = "white") {
    const w = Math.min(canvas.width, canvas.height);
    const cellSize = Math.min(canvas.width / mazeWidth, canvas.height / mazeHeight);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = primaryColor;
    ctx.lineWidth = Math.max(2, cellSize * 0.1);
    for (let i = 0; i < mazeHeight; i++) {
        for (let j = 0; j < mazeWidth; j++) {
            const x = j * cellSize;
            const y = i * cellSize;
            if (grid[i]![j]!.top) {
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + cellSize, y);
                ctx.stroke();
            }
            if (grid[i]![j]!.left) {
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x, y + cellSize);
                ctx.stroke();
            }
            if (visited[i]![j]! || (i === 0 && j === 0) || (i === mazeHeight - 1 && j === mazeWidth - 1)) {
                ctx.fillStyle = secondaryColor;
                if (i === 0 && j === 0) {
                    ctx.fillStyle = "green";
                } else if (i === mazeHeight - 1 && j === mazeWidth - 1) {
                    ctx.fillStyle = "red";
                }
                ctx.fillRect(x, y, cellSize, cellSize);
            }
            if (i == mazeHeight - 1 && j == mazeWidth - 1 && visited[i]![j]) {
                let pi = i;
                let pj = j;
                ctx.fillStyle = primaryColor;
                while (from[pi]![pj]! != -1) {
                    if (from[pi]![pj] == 0) {
                        pj -= 1;
                        ctx.fillRect(pj * cellSize + cellSize * 0.25, pi * cellSize + cellSize * 0.25, cellSize * 1.5, cellSize * 0.5);
                    } else if (from[pi]![pj] == 1) {
                        pi -= 1;
                        ctx.fillRect(pj * cellSize + cellSize * 0.25, pi * cellSize + cellSize * 0.25, cellSize * 0.5, cellSize * 1.5);
                    } else if (from[pi]![pj] == 2) {
                        pj += 1;
                        ctx.fillRect(pj * cellSize + cellSize * 0.75, pi * cellSize + cellSize * 0.25, -cellSize * 1.5, cellSize * 0.5);
                    } else if (from[pi]![pj] == 3) {
                        pi += 1;
                        ctx.fillRect(pj * cellSize + cellSize * 0.25, pi * cellSize + cellSize * 0.75, cellSize * 0.5, -cellSize * 1.5);
                    }
                }
            }
        }
    }
    ctx.beginPath();
    ctx.moveTo(0, mazeHeight * cellSize);
    ctx.lineTo(mazeWidth * cellSize, mazeHeight * cellSize);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(mazeWidth * cellSize, 0);
    ctx.lineTo(mazeWidth * cellSize, mazeHeight * cellSize);
    ctx.stroke();
}

function setMode(modeStr: string) {
    mode = modeStr;
    if (mode === "A*") {
        key = {
            get(num: number) {
                const i = Math.floor(num / mazeWidth);
                const j = num % mazeWidth;
                return -(
                    ((mazeHeight - i - 1) + 
                    (mazeWidth - j - 1)) +
                    (gScore[i]![j]!)
                );
            }
        }
    } else if (mode === "GBFS") {
        key = {
            get(num: number) {
                const i = Math.floor(num / mazeWidth);
                const j = num % mazeWidth;
                return -(
                    ((mazeHeight - i - 1) + 
                    (mazeWidth - j - 1))
                );
            }
        }
    }
    Notifications.notify("Maze mode set to " + mode, 2000, "teal");
}
function getMode() {
    return mode;
}

export { makeMaze, drawMaze, traverseIfTime, setMode, getMode, clearVisited, putInitPointer };