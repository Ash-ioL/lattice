import { Deque } from "../components/Deque.js";
import { MaxHeap, type Key } from "../components/MaxHeap.js";
import type { Supplier } from "../components/Supplier.js";
export declare class CircMaze {
    static zeroChildren: Array<number>;
    static getCells(level: number): number;
    static getNumFloorDupes(level: number): number;
    static getPreallocArr(levels: number): Array<number>;
    arr: Array<number>;
    numLevelsThing: number;
    visited: Array<boolean>;
    gScore: Array<number>;
    from: Array<number>;
    pointers: Deque<number>;
    mode: string;
    prevTime: number;
    key: Key;
    keySupplier: Supplier<Key>;
    pQueue: MaxHeap;
    constructor();
    setMode(mode: string): void;
    getMode(): string;
    makeMaze(levels: number): void;
    clearPathStuff(): void;
    dfs(): void;
    findEnd(): boolean;
    traverseIfTime(): boolean;
    draw(ctx: CanvasRenderingContext2D, primaryColor?: string, secondaryColor?: string): void;
}
//# sourceMappingURL=circularMaze.d.ts.map