import type { Supplier } from "./Supplier";
export interface Key {
    get(num: number): number;
}
export declare class MaxHeap {
    private heap;
    private key;
    constructor(arr?: number[] | null, key?: Supplier<Key>);
    get(): number | undefined;
    push(val: number): void;
    pop(): number | undefined;
    siftUp(i: number): void;
    siftDown(i: number): void;
    heapify(): void;
    getArr(): number[];
    size(): number;
    clear(): void;
}
//# sourceMappingURL=MaxHeap.d.ts.map