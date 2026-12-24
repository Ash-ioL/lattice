import type { Supplier } from "./Supplier.js";
export declare class Icons {
    static backgroundMetricContainer: HTMLDivElement;
    static cursorMetricContainer: HTMLDivElement;
    static backgroundControlsContainer: HTMLDivElement;
    static cursorControlsContainer: HTMLDivElement;
    static backgroundMetricList: Array<Metric<any>>;
    static cursorMetricList: Array<Metric<any>>;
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
    static getG(): string;
    static getLClick(): string;
    static getV(): string;
    static getBackTick(): string;
    static getUp(): string;
    static getDown(): string;
    static getLeft(): string;
    static getRight(): string;
    static getBackslash(): string;
    static getControl(icon: string, action: string): HTMLDivElement;
    static addBackgroundMetric(key: string, value: Supplier<string>): HTMLDivElement;
    static addCursorMetric(key: string, value: Supplier<string>): HTMLDivElement;
    static clearBackgroundControls(): void;
    static clearBackgroundMetrics(): void;
    static clearCursorMetrics(): void;
    static clearCursorControls(): void;
    static addBackgroundControl(div: HTMLDivElement): void;
    static addCursorControl(div: HTMLDivElement): void;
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