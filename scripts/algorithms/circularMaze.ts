import { Telemetry } from "../telemetryManager.js";

import { Deque } from "../components/Deque.js";
import { MaxHeap, type Key } from "../components/MaxHeap.js";
import type { Supplier } from "../components/Supplier.js";
import { RNG } from "../util.js";
import { getMode } from "./maze.js";

export class CircMaze {
    static zeroChildren: Array<number> = [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];

    static getCells(level: number) {
        if (level == 0) return 1;
        else return (2**(3 + Math.floor(Math.log2(level+1))));
    }

    static getNumFloorDupes(level: number) {
        return 2 ** (Math.floor(Math.log2(level + 1)));
    }

    static getPreallocArr(levels: number): Array<number> {
        let a = new Array<number>(2 ** (levels + 3)).fill(-1);
        let p: Array<number> = [...this.zeroChildren];
        let dupes = 1;
        for (let i = 0; i < levels; i++) {
            if (dupes == 0) dupes = this.getNumFloorDupes(i);
            dupes -= 1;
            if (i == 0) {
                a[1] = 0;
            } else {
                for (let c of p) {
                    a[c] = 0;
                }
                let np: number[] = [];
                
                for (let c of p) {
                    np.push(c*2);
                    if (dupes == 0) np.push(c*2+1);
                }

                p = np;
            }
        }
        return a;
    }

    arr: Array<number>;
    numLevelsThing = 14;
    visited: Array<boolean>;
    gScore: Array<number>;
    from: Array<number>;
    pointers: Deque<number> = new Deque<number>();
    mode: string = "DFS";
    prevTime: number = -1;

    key: Key = {
        get: (num: number) => {
            const level = Math.floor(Math.log2(num)) - 3;
            return -(
                level +
                this.gScore[num]!
            );
        }
    }

    keySupplier: Supplier<Key> = () => this.key;
    pQueue: MaxHeap = new MaxHeap(null, this.keySupplier);

    constructor() {
        this.numLevelsThing = Telemetry.entries["circ-maze/levels"];
        this.arr = CircMaze.getPreallocArr(this.numLevelsThing); // Telemetry.entries["circ-maze/levels"]); : Replace with telemetry
        this.visited = new Array<boolean>(this.arr.length).fill(false);
        this.gScore = new Array<number>(this.arr.length);
        this.from = CircMaze.getPreallocArr(this.numLevelsThing);
    }

    setMode(mode: string) {
        this.mode = mode;
        if (this.mode === "A*") {
            this.key = {
                get: (num: number) => {
                    const level = Math.floor(Math.log2(num)) - 3;
                    return -(
                        level +
                        this.gScore[num]!
                    );
                }
            }
        } else if (mode === "GBFS") {
            this.key = {
                get: (num: number) => {
                    const level = Math.floor(Math.log2(num)) - 3;
                    return -(
                        level
                    );
                }
            }
        }
    }

    getMode() {
        return this.mode;
    }

    makeMaze(levels: number) {
        this.numLevelsThing = levels;
        this.arr = CircMaze.getPreallocArr(this.numLevelsThing);
        this.visited = new Array<boolean>(this.arr.length).fill(false);
        this.gScore = new Array<number>(this.arr.length);
        this.from = CircMaze.getPreallocArr(this.numLevelsThing);
        this.dfs();
    }

    clearPathStuff() {
        this.visited = new Array<boolean>(this.arr.length).fill(false);
        this.gScore = new Array<number>(this.arr.length);
        this.from = CircMaze.getPreallocArr(this.numLevelsThing);
        this.pQueue.clear();
        this.pointers.clear();
        
        let start = 2 ** (this.numLevelsThing + 2);
        this.visited[start]! = true;
        this.gScore[start]! = 0;

        this.pQueue.push(start);
        this.pointers.push(start);
        this.prevTime = -1;
    }

    dfs() {
        let p: Array<number> = [1];
        let visited: Array<boolean> = new Array<boolean>(this.arr.length).fill(false);
        visited[1] = true;

        while (p.length > 0) {
            let u = p[p.length - 1]!;
            let found = false;
            if (u == 1) {
                let dirs: Array<number> = [...CircMaze.zeroChildren];
                for (let i = 0; i < dirs.length; i++) {
                    let rand = Math.floor(RNG.getRandom() * (dirs.length-i)) + i; // : Swap to RNG
                    let t = dirs[i];
                    dirs[i] = dirs[rand]!;
                    dirs[rand] = t!;
                }

                for (let np of dirs) {
                    if (np < visited.length && !visited[np]) {
                        visited[np] = true;
                        p.push(np);
                        found = true;
                        this.arr[np]! |= 4;
                        break;
                    }
                }


            } else {
                // 0 = nu >> 1
                // 1 = nu << 1
                // 2 = nu << 1 + 1
                // 3 = left
                // 4 = right

                
                let dirs = [
                    0, 1, 2, 3, 4
                ]

                for (let i = 0; i < 5; i++) {
                    let rand = Math.floor(RNG.getRandom() * (5-i)) + i; // : Swap to RNG
                    let t = dirs[i];
                    dirs[i] = dirs[rand]!;
                    dirs[rand] = t!;
                }

                for (let dir of dirs) {
                    let nu;
                    if (dir === 3 || dir === 4) {
                        let row = Math.floor(Math.log2(u));
                        let start = 2**row;
                        let end = 2**(row+1);
                        let cur = u - start;
                        let mod = end - start;
                        do {
                            cur = ((mod + cur) + (dir === 3 ? -1 : 1)) % mod;
                        } while (this.arr[start+cur] == -1);

                        nu = start + cur;
                    } else  {  
                        if (dir === 0) {
                            if (u < 32) nu = 1;
                            else nu = u >> 1;
                        }
                        else if (dir === 1) nu = u << 1;
                        else nu = (u << 1) + 1;
                    }


                    if (nu > 0 && nu < visited.length && !visited[nu] && nu !== u && this.arr[nu] != -1) {
                        visited[nu] = true;
                        found = true;
                        p.push(nu);
                        if (dir === 0) {
                            this.arr[nu]! |= 1;
                            this.arr[u]! |= 4;
                        } else if (dir === 1 || dir === 2) {
                            this.arr[nu]! |= 4;
                            this.arr[u]! |= 1;
                        } else if (dir === 3) {
                            this.arr[nu]! |= 2;
                            this.arr[u]! |= 8;
                        } else if (dir === 4) {
                            this.arr[nu]! |= 8;
                            this.arr[u]! |= 2;
                        }
                        break;
                    }
                }
            }

            if (!found) p.pop();
        }
    }

    findEnd(): boolean {
        let u: number;
        if (this.mode !== "A*" && this.mode !== "GBFS") {
            if (this.pointers.isEmpty()) return true;
            u = this.pointers.pop()!;
        } else {
            if (this.pQueue.size() === 0) return true;
            u = this.pQueue.pop()!;
        }
        // 0 = nu >> 1
        // 1 = nu << 1
        // 2 = nu << 1 + 1
        // 3 = left
        // 4 = right
        let dirs = [ 
            0, 1, 2, 3, 4
        ]
        for (const dir of dirs) {
            let nu;
            if (dir === 3 || dir === 4) {
                let row = Math.floor(Math.log2(u));
                let start = 2**row;
                let end = 2**(row+1);
                let cur = u - start;
                let mod = end - start;
                do {
                    cur = ((mod + cur) + (dir === 3 ? -1 : 1)) % mod;
                } while (this.arr[start+cur] == -1);

                nu = start + cur;
            } else  {  
                if (dir === 0) {
                    if (u >= 32) nu = u >> 1;
                    else nu = 1;
                } 
                else if (dir === 1) nu = u << 1;
                else nu = (u << 1) + 1;
            }
            if (nu > 0 && nu < this.visited.length && !this.visited[nu] && nu !== u && this.arr[nu] != -1) {
                if (
                    (dir === 0 && (this.arr[u]! & 4) !== 0) ||
                    ((dir === 1 || dir === 2) && (this.arr[nu]! & 4) !== 0) ||
                    (dir === 3 && (this.arr[u]! & 8) !== 0) || 
                    (dir === 4 && (this.arr[u]! & 2) !== 0)
                ) {
                    if (nu === 1) {
                        this.gScore[nu] = this.gScore[u]! + 1;
                        this.visited[nu] = true;
                        this.from[nu] = u;
                        return true;
                    }
                    this.visited[nu] = true;
                    this.gScore[nu] = this.gScore[u]! + 1;

                    this.from[nu] = u;
                    if (this.mode === "DFS") {
                        this.pointers.push(nu);
                    } else if (this.mode === "BFS") {
                        this.pointers.pushleft(nu);
                    } else if (this.mode === "1-0") {
                        if (dir === 0 || dir === 3 || dir === 4) {
                            this.pointers.push(nu);
                        } else {
                            this.pointers.pushleft(nu);
                        }
                    } else if (this.mode === "A*" || this.mode === "GBFS") { 
                        this.pQueue.push(nu);
                    }
                }
            }
            // idx2++;
        }
        return false;
    }

    traverseIfTime() {
        const currentTime = performance.now();
        if (currentTime - this.prevTime >= Telemetry.entries["circ-maze/interval"]) {
            this.prevTime = currentTime;
            return this.findEnd();
        }
        return false;
    }

    draw(ctx: CanvasRenderingContext2D, primaryColor = "white", secondaryColor = "white") {
        ctx.globalCompositeOperation = 'destination-over';
        let canvas: HTMLCanvasElement = ctx.canvas;
        let smaller = Math.min(canvas.height, canvas.width);
        let center = [smaller / 2, smaller / 2];
        let maxRad = smaller / 2 * 0.8;
        let levelHeight = maxRad / this.numLevelsThing; // Replace with telementry
        let prevLevel = -1;
        let cellsSeen = 0;

        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = Math.min(2, 14 / Math.sqrt(this.numLevelsThing));

        for (let i = 16; i < this.arr.length; i++) {
            if (this.arr[i] === -1) continue;
            let level = Math.floor(Math.log2(i)) - 3;
            let cellsInLevel = CircMaze.getCells(level);
            if (level != prevLevel) {
                cellsSeen = 0;
                prevLevel = level;
            }
            let pos = cellsSeen;//i - 2**(level+3);
            cellsSeen++;
            let theta = Math.PI * 2 / cellsInLevel;
            let startRad = levelHeight * level;
            let endRad = startRad + levelHeight;
            let startTheta = theta * pos;
            let endTheta = startTheta + theta;

            let val = this.arr[i]!;
            
            if ((val & 2) === 0) { // right
                ctx.beginPath();
                ctx.moveTo(center[0]! + startRad * Math.cos(startTheta+theta), center[1]! + startRad * Math.sin(startTheta+theta));
                ctx.lineTo(center[0]! + endRad * Math.cos(startTheta+theta), center[1]! + endRad * Math.sin(startTheta+theta));
                ctx.stroke();
            }
            if ((val & 4) === 0) { // bottom
                ctx.beginPath();
                ctx.arc(center[0]!, center[1]!, startRad, startTheta, startTheta + theta)
                ctx.stroke();
            }
            if ((val & 8) === 0) { // left
                ctx.beginPath();
                ctx.moveTo(center[0]! + startRad * Math.cos(startTheta), center[1]! + startRad * Math.sin(startTheta));
                ctx.lineTo(center[0]! + endRad * Math.cos(startTheta), center[1]! + endRad * Math.sin(startTheta));
                ctx.stroke();
            }

            // ctx.beginPath();
            // ctx.moveTo(center[0]! + endRad * Math.cos(endTheta), center[1]! + endRad * Math.sin(endTheta));
            // ctx.lineTo(center[0]! + startRad * Math.cos(endTheta), center[1]! + startRad * Math.sin(endTheta));
            // ctx.arcTo(center[0]! + startRad * Math.cos(endTheta), center[1]! + startRad * Math.sin(endTheta), center[0]! + startRad * Math.cos(startTheta), center[1]! + startRad * Math.sin(startTheta), startRad);
            // ctx.lineTo(center[0]! + endRad * Math.cos(startTheta), center[1]! + endRad * Math.sin(startTheta));
            // ctx.arcTo(center[0]! + endRad * Math.cos(startTheta), center[1]! + endRad * Math.sin(startTheta), center[0]! + endRad * Math.cos(endTheta), center[1]! + endRad * Math.sin(endTheta), endRad);
            ctx.beginPath();

            ctx.moveTo(
            center[0]! + endRad * Math.cos(endTheta),
            center[1]! + endRad * Math.sin(endTheta)
            );

            ctx.lineTo(
            center[0]! + startRad * Math.cos(endTheta),
            center[1]! + startRad * Math.sin(endTheta)
            );

            ctx.arc(center[0]!, center[1]!, startRad, endTheta, startTheta, true);

            ctx.lineTo(
            center[0]! + endRad * Math.cos(startTheta),
            center[1]! + endRad * Math.sin(startTheta)
            );

            ctx.arc(center[0]!, center[1]!, endRad, startTheta, endTheta, false);

            ctx.closePath();
            let fill = true;
            if (i === (2 ** (this.numLevelsThing + 2))) ctx.fillStyle = "green";
            else if (this.visited[i]) ctx.fillStyle = secondaryColor;
            else fill = false;

            if (fill) ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(center[0]!, center[1]!, maxRad, 0, Math.PI * 2);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(center[0]!, center[1]!, maxRad / this.numLevelsThing, 0, Math.PI * 2);
        ctx.fillStyle = "red";
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
        let p = 1;
        ctx.beginPath();
        ctx.moveTo(center[0]!, center[1]!);
        ctx.lineWidth*=3;
        ctx.strokeStyle = primaryColor;
        while (this.from[p]) {
            let f = this.from[p]!;
            let level = Math.floor(Math.log2(f)) - 3;
            let numCells = CircMaze.getCells(level);
            let theta = Math.PI * 2 / numCells;
            let rowStart = 2 ** (level + 3);
            let cell = 0;
            for (let i = rowStart; i < f; i++) {
                if (this.arr[i] !== -1) cell++;
            }
            let rad = levelHeight * level + 0.5 * levelHeight;
            let x = rad * Math.cos(theta * (cell + 0.5));
            let y = rad * Math.sin(theta * (cell + 0.5));
            ctx.lineTo(center[0]! + x, center[1]! + y);
            p = f
        }
        ctx.stroke();
        ctx.restore();
    }
}

let maze = new CircMaze();
maze.dfs();
let ctx = (document.getElementById("whiteboard") as HTMLCanvasElement).getContext('2d')!;
let canvas = ctx.canvas;
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

maze.draw(ctx);