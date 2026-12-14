import { MouseUtil, RNG } from "../util.js";
import { Telemetry } from "../telemetryManager.js";
import { currentCursorMode, CursorMode } from "../main.js";
let isLoading = false;
// Conways game of life
// Rules:
// No neigbhors, dead, 1 neigthbor, dead, 2 neighbors, alive
// 3 live neighbors cause a new cell to be born
// 4 r more neighbors = deadd
// 128, 64, 32, 16, 8, 4, 2, 1
let prevTime = performance.now();
let prevUpdates = 0;
let updateStreak = 1;
let n; // rows
let grid;
let nextGrid;
let blockSize;
let cols;
function createGrid() {
    n = Telemetry.entries["conways/size"];
    grid = Array(n).fill(0n);
    nextGrid = Array(n).fill(0n);
    blockSize = window.innerHeight / n;
    cols = Math.floor(window.innerWidth / blockSize);
}
function getInterval() {
    return Telemetry.entries["conways/interval"];
}
createGrid();
function randomBigIntFromRNG(n) {
    let result = 0n;
    let bitsRemaining = n;
    while (bitsRemaining >= 32) {
        const chunk = BigInt(Math.floor(RNG.getRandom() * 0x100000000));
        result = (result << 32n) | chunk;
        bitsRemaining -= 32;
    }
    if (bitsRemaining > 0) {
        const chunk = BigInt(Math.floor(RNG.getRandom() * (2 ** bitsRemaining)));
        result = (result << BigInt(bitsRemaining)) | chunk;
    }
    return result;
}
export function exportGrid() {
    let res = "";
    for (let mask of grid) {
        res += mask.toString(2).padStart(cols, "0");
    }
    return res;
}
export function importGrid(s) {
    createGrid();
    grid = [];
    let n = s.length;
    if (n % cols !== 0 || n / cols !== Telemetry.entries["conways/size"]) {
        initGrid();
        alert("Grid code might be invalid for this confiugration of rows and columns. A random grid was generated instead.");
        return;
    }
    while (s) {
        let row = s.slice(0, cols);
        grid.push(BigInt("0b" + row));
        s = s.slice(cols);
    }
}
export function initGrid() {
    createGrid();
    for (let i = 0; i < grid.length; i++) {
        grid[i] = randomBigIntFromRNG(cols) & randomBigIntFromRNG(cols);
    }
    clearNextGrid();
}
initGrid();
// export function startLoading() {
//     isLoading = true;
//     loadingScreen.style.display = "";
//     initGrid();
//     loop();
// }
// export function stopLoading() {
//     loadingScreen.style.display = "none";
//     isLoading = false;
// }
function clearNextGrid() {
    for (let i = 0; i < nextGrid.length; i++) {
        nextGrid[i] = 0n;
    }
}
function copyNextGrid() {
    for (let i = 0; i < nextGrid.length; i++) {
        grid[i] = nextGrid[i];
    }
}
function updateGrid() {
    clearNextGrid();
    let i = 2n ** (BigInt(cols) - 1n);
    let updates = 0;
    const maxBit = 1n << (BigInt(cols) - 1n);
    while (i > 0n) {
        for (let j = 0; j < n; j++) {
            let neighbors = 0;
            if (j > 0 && grid[j - 1] & i)
                neighbors++;
            if (j < grid.length - 1 && grid[j + 1] & i)
                neighbors++;
            if (i < maxBit && grid[j] & (i * 2n))
                neighbors++;
            if (i > 1n && grid[j] & (i / 2n))
                neighbors++;
            if (i > 1n && j > 0 && grid[j - 1] & (i / 2n))
                neighbors++;
            if (i > 1n && j < grid.length - 1 && grid[j + 1] & (i / 2n))
                neighbors++;
            if (i < maxBit && j > 0 && grid[j - 1] & (i * 2n))
                neighbors++;
            if (i < maxBit && j < grid.length - 1 && grid[j + 1] & (i * 2n))
                neighbors++;
            if (neighbors == 2 && grid[j] & i) {
                nextGrid[j] |= i;
                updates += 1;
            }
            else if (neighbors == 3) {
                nextGrid[j] |= i;
                updates += 1;
            }
        }
        i /= 2n;
    }
    copyNextGrid();
    if (updates == prevUpdates) {
        updateStreak++;
        if (updateStreak > Telemetry.entries["conways/maxUpdates"] && Telemetry.entries["conways/maxUpdates"] > 0 && !Telemetry.entries["conways/autoReset"]) {
            initGrid();
            updateStreak = 1;
        }
    }
    else {
        updateStreak = 1;
    }
    prevUpdates = updates;
}
export function toggleAtMouse() {
    let x = MouseUtil.x();
    let y = MouseUtil.y();
    if (x && y) {
        let row = Math.floor(y / blockSize);
        let col = Math.floor(x / blockSize);
        let mask = 2n ** BigInt(col);
        grid[row] ^= mask;
    }
}
export function updateGridIfTime() {
    if (prevTime === -1)
        prevTime = performance.now();
    let curTime = performance.now();
    let deltaTime = curTime - prevTime;
    if (deltaTime > getInterval() && !Telemetry.entries["conways/paused"]) {
        prevTime = curTime;
        updateGrid();
    }
}
export function clearGrid() {
    for (let i = 0; i < grid.length; i++) {
        grid[i] = 0n;
    }
}
export function drawGrid(canvas, ctx, primaryColor = "white", secondaryColor = "white") {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = secondaryColor;
    ctx.lineWidth = 3 / n;
    let cellWidth = window.innerHeight / n;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < cols; j++) {
            let x = MouseUtil.x();
            let y = MouseUtil.y();
            let mask = 2n ** BigInt(j);
            ctx.fillStyle = primaryColor;
            if (currentCursorMode === CursorMode.None && Telemetry.entries["conways/paused"] && x && y && x < j * cellWidth + cellWidth && x > j * cellWidth && y < i * cellWidth + cellWidth && y > i * cellWidth) {
                ctx.fillStyle = secondaryColor;
                if (!(BigInt(grid[i]) & mask)) {
                    ctx.fillRect(j * cellWidth, i * cellWidth, cellWidth, cellWidth);
                }
            }
            ctx.strokeRect(j * cellWidth, i * cellWidth, cellWidth, cellWidth);
            if (BigInt(grid[i]) & mask) {
                ctx.fillRect(j * cellWidth, i * cellWidth, cellWidth, cellWidth);
            }
        }
    }
}
// loop();
// function loop() {
//     if (prevTime === -1) prevTime = Date.now();
//     let curTime = Date.now();
//     let deltaTime = curTime - prevTime;
//     if (deltaTime > 150) {
//         prevTime = curTime;
//         clearNextGrid();
//         updateGrid();
//         drawGrid();
//     }
//     if (isLoading)
//         requestAnimationFrame(loop);
// }
//# sourceMappingURL=conways.js.map