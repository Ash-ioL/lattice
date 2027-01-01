export interface MouseEvents {
    click(): void;
    move(): void;
    hold(): void;
    scroll(): void;
    up?(): void;
}
export interface KeyboardEvents {
    keyHold(keys: Record<string, boolean | undefined>): void;
    keyDown(key: string): void;
    keyUp(key: string): void;
}
export interface ForeverEvent {
    run(): void;
}
export declare let scrollY: number;
export declare function isMouseDown(): boolean;
export declare function initMouseEvents(canvas: HTMLCanvasElement): void;
export declare function initKeyboardEvents(): void;
export declare function mouseTasks(): void;
export declare function keyboardTasks(): void;
export declare function setMouseEvents(newMouseEvents: MouseEvents): void;
export declare function setMouseEvents2(newMouseEvents: MouseEvents): void;
export declare function setKeyboardEvents(newKeyboardEvents: KeyboardEvents): void;
export declare function setKeyBoardEvents2(newKeyboardEvents: KeyboardEvents): void;
export declare function resetMouseEvents1(): void;
export declare function resetMouseEvents2(): void;
export declare function resetKeyboardEvents1(): void;
export declare function resetKeyboardEvents2(): void;
export declare function setForeverEvent(newForeverEvent: ForeverEvent): void;
export declare function resetForeverEvent(): void;
//# sourceMappingURL=events.d.ts.map