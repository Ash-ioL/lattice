export declare class DrawingStates {
    static Idle: string;
    static Drawing: string;
    static Filling: string;
    static EyeDropping: string;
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
    constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D);
    getState(): string;
    setState(newState: string): void;
    newSize(): void;
    recordStrokePoint(): void;
    fill(x?: number, y?: number, primary?: boolean): void;
    private rgbToHex;
    eyeDrop(primary?: boolean): null | undefined;
    circle(x: number, y: number, radius: number, primary?: boolean): void;
    finishStroke(size: number): void;
    clearStroke(): void;
    containsNotDefault(): boolean;
    putImageData(): void;
    mouseDown(): void;
    mouseMove(): void;
    mouseHold(): void;
    mouseUp(): void;
}
//# sourceMappingURL=DrawingTool.d.ts.map