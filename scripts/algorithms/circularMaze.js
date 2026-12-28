// import { Telemetry } from "../telemetryManager";
let numLevelsThing = 14;
class CircMaze {
    static zeroChildren = [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];
    static getCells(level) {
        if (level == 0)
            return 1;
        else
            return (2 ** (3 + Math.floor(Math.log2(level + 1))));
    }
    static getNumFloorDupes(level) {
        return 2 ** (Math.floor(Math.log2(level + 1)));
    }
    static getPreallocArr(levels) {
        let a = new Array(2 ** (levels + 3)).fill(-1);
        let p = [...this.zeroChildren];
        let dupes = 1;
        for (let i = 0; i < levels; i++) {
            if (dupes == 0)
                dupes = this.getNumFloorDupes(i);
            dupes -= 1;
            if (i == 0) {
                a[1] = 0;
            }
            else {
                for (let c of p) {
                    a[c] = 0;
                }
                let np = [];
                for (let c of p) {
                    np.push(c * 2);
                    if (dupes == 0)
                        np.push(c * 2 + 1);
                }
                p = np;
            }
        }
        return a;
    }
    arr;
    constructor() {
        this.arr = CircMaze.getPreallocArr(numLevelsThing); // Telemetry.entries["circ-maze/levels"]); TODO: Replace with telemetry
    }
    dfs() {
        let p = [1];
        let visited = new Array(this.arr.length).fill(false);
        visited[1] = true;
        while (p.length > 0) {
            let u = p[p.length - 1];
            let found = false;
            if (u == 1) {
                let dirs = [...CircMaze.zeroChildren];
                for (let i = 0; i < dirs.length; i++) {
                    let rand = Math.floor(Math.random() * (dirs.length - i)) + i; // TODO: Swap to RNG
                    let t = dirs[i];
                    dirs[i] = dirs[rand];
                    dirs[rand] = t;
                }
                for (let np of dirs) {
                    if (np < visited.length && !visited[np]) {
                        visited[np] = true;
                        p.push(np);
                        found = true;
                        break;
                    }
                }
            }
            else {
                // 0 = nu >> 1
                // 1 = nu << 1
                // 2 = nu << 1 + 1
                // 3 = left
                // 4 = right
                let dirs = [
                    0, 1, 2, 3, 4
                ];
                for (let i = 0; i < 5; i++) {
                    let rand = Math.floor(Math.random() * (5 - i)) + i; // TODO: Swap to RNG
                    let t = dirs[i];
                    dirs[i] = dirs[rand];
                    dirs[rand] = t;
                }
                for (let dir of dirs) {
                    let nu;
                    if (dir === 3 || dir === 4) {
                        let row = Math.floor(Math.log2(u));
                        let start = 2 ** row;
                        let end = 2 ** (row + 1);
                        let cur = u - start;
                        let mod = end - start;
                        do {
                            cur = ((mod + cur) + (dir === 3 ? -1 : 1)) % mod;
                        } while (this.arr[start + cur] == -1);
                        nu = start + cur;
                    }
                    else {
                        if (dir === 0)
                            nu = u >> 1;
                        else if (dir === 1)
                            nu = u << 1;
                        else
                            nu = (u << 1) + 1;
                    }
                    if (nu > 0 && nu < visited.length && !visited[nu] && nu !== u && this.arr[nu] != -1) {
                        visited[nu] = true;
                        found = true;
                        p.push(nu);
                        if (dir === 0) {
                            this.arr[nu] |= 1;
                            this.arr[u] |= 4;
                        }
                        else if (dir === 1 || dir === 2) {
                            this.arr[nu] |= 4;
                            this.arr[u] |= 1;
                        }
                        else if (dir === 3) {
                            this.arr[nu] |= 2;
                            this.arr[u] |= 8;
                        }
                        else if (dir === 4) {
                            this.arr[nu] |= 8;
                            this.arr[u] |= 2;
                        }
                        break;
                    }
                }
            }
            if (!found)
                p.pop();
        }
    }
    draw(ctx) {
        let canvas = ctx.canvas;
        let smaller = Math.min(canvas.height, canvas.width);
        let center = [smaller / 2, smaller / 2];
        let maxRad = smaller / 2;
        let levelHeight = maxRad / numLevelsThing; // TODO: Replace with telementry
        let prevLevel = -1;
        let cellsSeen = 0;
        for (let i = 16; i < this.arr.length; i++) {
            if (this.arr[i] === -1)
                continue;
            let level = Math.floor(Math.log2(i)) - 3;
            let cellsInLevel = CircMaze.getCells(level);
            if (level != prevLevel) {
                cellsSeen = 0;
                prevLevel = level;
            }
            let pos = cellsSeen; //i - 2**(level+3);
            cellsSeen++;
            let theta = Math.PI * 2 / cellsInLevel;
            let startRad = levelHeight * level;
            let endRad = startRad + levelHeight;
            let startTheta = theta * pos;
            let val = this.arr[i];
            if ((val & 2) === 0) { // right
                ctx.beginPath();
                ctx.moveTo(center[0] + startRad * Math.cos(startTheta + theta), center[1] + startRad * Math.sin(startTheta + theta));
                ctx.lineTo(center[0] + endRad * Math.cos(startTheta + theta), center[1] + endRad * Math.sin(startTheta + theta));
                ctx.stroke();
            }
            if ((val & 4) === 0) { // bottom
                ctx.beginPath();
                ctx.arc(center[0], center[1], startRad, startTheta, startTheta + theta);
                ctx.stroke();
            }
            if ((val & 8) === 0) { // left
                ctx.beginPath();
                ctx.moveTo(center[0] + startRad * Math.cos(startTheta), center[1] + startRad * Math.sin(startTheta));
                ctx.lineTo(center[0] + endRad * Math.cos(startTheta), center[1] + endRad * Math.sin(startTheta));
                ctx.stroke();
            }
        }
        ctx.beginPath();
        ctx.arc(center[0], center[1], maxRad, 0, Math.PI * 2);
        ctx.stroke();
    }
}
let maze = new CircMaze();
maze.dfs();
let ctx = document.getElementById("whiteboard").getContext('2d');
let canvas = ctx.canvas;
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
maze.draw(ctx);
export {};
//# sourceMappingURL=circularMaze.js.map