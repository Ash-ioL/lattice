import type { Supplier } from "./Supplier";

export interface Key {
    get(num: number) : number;
}

const defaultKey: Key = {
    get(num) {
        return num;
    }
}
const defaultKeySup: Supplier<Key> = () => defaultKey;

export class MaxHeap {
    private heap: number[];
    private key: Supplier<Key>;
    constructor(arr?: number[] | null , key? : Supplier<Key>) {
        this.heap = arr ? [-1, ...arr] : [-1];
        this.key = key ?? defaultKeySup
        this.heapify();
    }


    get(): number | undefined {
        return this.heap[1];
    }
    
    push(val: number) {
        this.heap.push(val);
        this.siftUp(this.heap.length - 1);
    }

    pop(): number | undefined {
        if (this.heap.length <= 1) return undefined;
        let res = this.heap[1];
        let last = this.heap.pop()!;
        if (this.heap.length > 1) {
            this.heap[1] = last;
            this.siftDown(1);
        }
        return res;
    }

    siftUp(i: number) {
        if (i === 1) return;
        let p = i >> 1;
        if (this.key().get(this.heap[p]!) >= this.key().get(this.heap[i]!)) return;
        let t = this.heap[p]!;
        this.heap[p] = this.heap[i]!;
        this.heap[i] = t;
        this.siftUp(p);
    }

    siftDown(i: number) {
        const n = this.heap.length;
        if (i > ((n - 1) >> 1)) return;

        let left = i << 1;
        let right = left + 1;

        if (right >= n || this.key().get(this.heap[left]!) > this.key().get(this.heap[right]!)) {
            if (this.key().get(this.heap[left]!) > this.key().get(this.heap[i]!)) {
                let t = this.heap[left]!;
                this.heap[left] = this.heap[i]!;
                this.heap[i] = t;
                this.siftDown(left);
            }
        } else {
            if (this.key().get(this.heap[right]!) > this.key().get(this.heap[i]!)) {
                let t = this.heap[right]!;
                this.heap[right] = this.heap[i]!;
                this.heap[i] = t;
                this.siftDown(right);
            } 
        }
    }

    heapify() {
        const n = this.heap.length;
        if (n <= 1) return;
        const lastNonLeaf = n >> 1;

        for (let i = lastNonLeaf; i > 0; i--) {
            this.siftDown(i);
        }
    }

    getArr(): number[] {
        return this.heap.slice(1);
    }

    size(): number {
        return this.heap.length - 1;
    }

    clear() {
        this.heap = [-1];
    }
}