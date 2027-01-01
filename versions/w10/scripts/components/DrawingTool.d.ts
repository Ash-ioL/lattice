export declare class DrawingStates {
    static Idle: string;
    static Drawing: string;
    static Filling: string;
    static EyeDropping: string;
}
export declare class ToggleStates {
    static Erasing: string;
    static NotErasing: string;
    static Mirroring: string;
    static NotMirroring: string;
}
export declare class DrawingTool {
    private canvas;
    private ctx;
    private board;
    private stroke;
    private prevTime;
    private hiddenCanvas;
    private hiddenCtx;
    private state;
    private erasing;
    private mirroring;
    private pressure;
    private mirrorCnt;
    constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D);
    getMirrorSides(): number;
    getState(): string;
    setState(newState: string): void;
    newSize(): void;
    recordStrokePoint(): void;
    fill(erasing?: boolean, x?: number, y?: number, primary?: boolean): void;
    private rgbToHex;
    eyeDrop(primary?: boolean): null | undefined;
    circle(x: number, y: number, radius: number, primary?: boolean, erasing?: boolean): void;
    finishStroke(size?: number, erasing?: boolean): void;
    flushStroke(): void;
    getCartesian(mag: number, theta: number): [number, number];
    getPolar(x: number, y: number): [number, number];
    clearStroke(): void;
    containsNotDefault(): boolean;
    clearBoard(): void;
    putImageData(): void;
    setStates(): void;
    mouseMove(): void;
    mouseHold(): void;
    mouseUp(): void;
    mouseClick(): void;
    keyPress(key: string): void;
}
//# sourceMappingURL=DrawingTool.d.ts.map