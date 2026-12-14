import { RNG } from "../util.js";
let isLoading = false;
// Conways game of life
// Rules:
// No neigbhors, dead, 1 neigthbor, dead, 2 neighbors, alive
// 3 live neighbors cause a new cell to be born
// 4 r more neighbors = deadd
// 128, 64, 32, 16, 8, 4, 2, 1
let prevTime = Date.now();
let prevUpdates = 0;
let updateStreak = 1;
let interval = 2;
let n = 200; // rows
let maxUpdates = 100;
let blockSize = window.innerHeight / n;
let cols = Math.floor(window.innerWidth / blockSize);
let grid = Array(n).fill(0n);
let nextGrid = Array(n).fill(0n);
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
function initGrid() {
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
        if (updateStreak > maxUpdates) {
            initGrid();
            updateStreak = 1;
        }
    }
    else {
        updateStreak = 1;
    }
    prevUpdates = updates;
}
export function updateGridIfTime() {
    if (prevTime === -1)
        prevTime = Date.now();
    let curTime = Date.now();
    let deltaTime = curTime - prevTime;
    if (deltaTime > interval) {
        prevTime = curTime;
        updateGrid();
    }
}
export function drawGrid(canvas, ctx, primaryColor = "white", secondaryColor = "white") {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = secondaryColor;
    ctx.fillStyle = primaryColor;
    ctx.lineWidth = 30 / n;
    let cellWidth = window.innerHeight / n;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < cols; j++) {
            let mask = 2n ** BigInt(j);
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