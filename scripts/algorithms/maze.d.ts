import { MazeBox } from "../components/MazeBox.js";
export declare function setMazeSize(size: number): void;
declare function makeMaze(weird?: boolean): Array<Array<MazeBox>>;
declare function clearVisited(): void;
declare function putInitPointer(): void;
export declare function isVisitedEmpty(): boolean;
declare function traverseIfTime(): boolean;
declare function drawMaze(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, primaryColor?: string, secondaryColor?: string): void;
declare function setMode(modeStr: string): void;
declare function getMode(): string;
export { makeMaze, drawMaze, traverseIfTime, setMode, getMode, clearVisited, putInitPointer };
//# sourceMappingURL=maze.d.ts.map