export declare class DrawingTool {
    private canvas;
    private ctx;
    private board;
    private stroke;
    private prevTime;
    private hiddenCanvas;
    private hiddenCtx;
    constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D);
    newSize(): void;
    recordStrokePoint(): void;
    fill(x: number, y: number, r: number, g: number, b: number, a: number): void;
    private rgbToHex;
    eyeDrop(primary?: boolean): null | undefined;
    circle(x: number, y: number, radius: number, primary?: boolean): void;
    finishStroke(size: number): void;
    clearStroke(): void;
    containsNotDefault(): boolean;
    putImageData(): void;
}
//# sourceMappingURL=DrawingTool.d.ts.map