import type { Supplier } from "./Supplier.js";
export declare class Icons {
    static metricContainer: HTMLDivElement;
    static controlsContainer: HTMLDivElement;
    static metricList: Array<Metric<any>>;
    static getA(): string;
    static getW(): string;
    static getS(): string;
    static getD(): string;
    static getB(): string;
    static get1(): string;
    static getScroll(): string;
    static getE(): string;
    static getQ(): string;
    static getR(): string;
    static getC(): string;
    static getLClick(): string;
    static getV(): string;
    static getBackTick(): string;
    static getUp(): string;
    static getDown(): string;
    static getLeft(): string;
    static getRight(): string;
    static getControl(icon: string, action: string): HTMLDivElement;
    static addMetric(key: string, value: Supplier<string>): HTMLDivElement;
    static clearControls(): void;
    static clearMetrics(): void;
    static addControl(div: HTMLDivElement): void;
    static updateMetrics(): void;
}
declare class Metric<T> {
    val: Supplier<T>;
    div: HTMLDivElement;
    keyDiv: HTMLDivElement;
    valDiv: HTMLDivElement;
    constructor(val: Supplier<T>, div: HTMLDivElement);
    update(): void;
}
export {};
//# sourceMappingURL=Icons.d.ts.map