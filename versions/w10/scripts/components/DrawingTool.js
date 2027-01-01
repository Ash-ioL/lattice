import { getPaintbrushPrimaryColor, getPaintbrushSecondaryColor, getPrimaryColor, getSecondaryColor, setPaintbrushPrimaryColor, setPaintbrushSecondaryColor } from "../input.js";
import { Notifications } from "../notifications.js";
import { Telemetry } from "../telemetryManager.js";
import { MouseUtil } from "../util.js";
import { Deque } from "./Deque.js";
let options = document.getElementById("drawing-tool-options");
export class DrawingStates {
    static Idle = "idle";
    static Drawing = "drawing";
    static Filling = "filling";
    static EyeDropping = "eye-dropping";
}
export class ToggleStates {
    static Erasing = "erasing";
    static NotErasing = "not erasing";
    static Mirroring = "mirroring";
    static NotMirroring = "not mirroring";
}
export class DrawingTool {
    canvas;
    ctx;
    board;
    stroke = new Deque();
    prevTime = -1;
    hiddenCanvas;
    hiddenCtx;
    state = DrawingStates.Idle;
    erasing = false;
    mirroring = false;
    pressure = false;
    mirrorCnt = 1;
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.board = ctx.getImageData(0, 0, canvas.width, canvas.height);
        this.hiddenCanvas = document.createElement("canvas");
        this.hiddenCanvas.style.display = "none";
        this.hiddenCanvas.width = canvas.width;
        this.hiddenCanvas.height = canvas.height;
        this.hiddenCtx = this.hiddenCanvas.getContext("2d");
        options.addEventListener("change", () => {
            this.setStates();
        });
        this.setStates();
    }
    getMirrorSides() {
        return this.mirrorCnt;
    }
    getState() {
        return this.state;
    }
    setState(newState) {
        this.state = newState;
    }
    newSize() {
        let w = window.innerWidth;
        let h = window.innerHeight;
        this.hiddenCanvas.width = w;
        this.hiddenCanvas.height = h;
        let newBoard = this.ctx.getImageData(0, 0, w, h);
        for (let i = 0; i < newBoard.height; i++) {
            for (let j = 0; j < newBoard.width; j++) {
                let newIndex = (i * newBoard.width + j) * 4;
                let oldIndex = (i * this.board.width + j) * 4;
                if (i < this.board.height && j < this.board.width) {
                    newBoard.data[newIndex] = this.board.data[oldIndex];
                    newBoard.data[newIndex + 1] = this.board.data[oldIndex + 1];
                    newBoard.data[newIndex + 2] = this.board.data[oldIndex + 2];
                    newBoard.data[newIndex + 3] = this.board.data[oldIndex + 3];
                }
                else {
                    newBoard.data[newIndex] = 0;
                    newBoard.data[newIndex + 1] = 0;
                    newBoard.data[newIndex + 2] = 0;
                    newBoard.data[newIndex + 3] = 0;
                }
            }
        }
        this.board = newBoard;
        this.prevTime = -1;
    }
    recordStrokePoint() {
        let x = MouseUtil.x();
        let y = MouseUtil.y();
        if (x === undefined || y === undefined)
            return;
        this.stroke.push(y * this.canvas.width + x);
    }
    fill(erasing = false, x = MouseUtil.x(), y = MouseUtil.y(), primary = true) {
        if (x === undefined || y === undefined)
            return;
        let colorHex = primary ? getPaintbrushPrimaryColor() : getPaintbrushSecondaryColor();
        let r = parseInt(colorHex.slice(1, 3), 16);
        let g = parseInt(colorHex.slice(3, 5), 16);
        let b = parseInt(colorHex.slice(5, 7), 16);
        let a = erasing ? 0 : 255;
        let pointers = [];
        pointers.push(y * this.canvas.width + x);
        let batch = [];
        let visited = new Map();
        let initCompressed = y * this.canvas.width + x;
        let initR = this.board.data[initCompressed * 4];
        let initG = this.board.data[initCompressed * 4 + 1];
        let initB = this.board.data[initCompressed * 4 + 2];
        let initA = this.board.data[initCompressed * 4 + 3];
        if (initR === r && initG === g && initB === b && initA === a) {
            return;
        }
        this.board.data[initCompressed * 4] = r;
        this.board.data[initCompressed * 4 + 1] = g;
        this.board.data[initCompressed * 4 + 2] = b;
        this.board.data[initCompressed * 4 + 3] = a;
        while (pointers.length > 0) {
            let pointer = pointers.pop();
            let px = pointer % this.canvas.width;
            let py = Math.floor(pointer / this.canvas.width);
            const dirs = [
                [-1, 0],
                [1, 0],
                [0, -1],
                [0, 1]
            ];
            for (let i = 0; i < dirs.length; i++) {
                const [dx, dy] = dirs[i];
                let newX = px + dx;
                let newY = py + dy;
                if (newX < 0 || newX >= this.canvas.width || newY < 0 || newY >= this.canvas.height) {
                    continue;
                }
                let compressed = newY * this.canvas.width + newX;
                if (visited.has(compressed)) {
                    continue;
                }
                let red = this.board.data[compressed * 4];
                let green = this.board.data[compressed * 4 + 1];
                let blue = this.board.data[compressed * 4 + 2];
                let alpha = this.board.data[compressed * 4 + 3];
                if (red !== initR || green !== initG || blue !== initB || alpha !== initA) {
                    continue;
                }
                this.board.data[compressed * 4] = r;
                this.board.data[compressed * 4 + 1] = g;
                this.board.data[compressed * 4 + 2] = b;
                this.board.data[compressed * 4 + 3] = a;
                visited.set(compressed, true);
                batch.push(compressed);
            }
            if (pointers.length === 0) {
                pointers = batch;
                batch = [];
            }
        }
    }
    rgbToHex(r, g, b) {
        const toHex = (n) => n.toString(16).padStart(2, "0");
        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    }
    eyeDrop(primary = true) {
        let x = MouseUtil.x();
        let y = MouseUtil.y();
        if (x === undefined || y === undefined)
            return null;
        let compressed = y * this.canvas.width + x;
        let r = this.board.data[compressed * 4];
        let g = this.board.data[compressed * 4 + 1];
        let b = this.board.data[compressed * 4 + 2];
        let a = this.board.data[compressed * 4 + 3];
        if (primary) {
            setPaintbrushPrimaryColor(this.rgbToHex(r, g, b));
        }
        else {
            setPaintbrushSecondaryColor(this.rgbToHex(r, g, b));
        }
        navigator.clipboard.writeText(this.rgbToHex(r, g, b)).then(() => {
            Notifications.notify(`Copied ${this.rgbToHex(r, g, b)} to clipboard`, 2000, "darkgreen");
        }).catch((err) => {
            Notifications.notify(`Copy no work: ${err}`, 2000, "darkred");
        });
    }
    circle(x, y, radius, primary = true, erasing = this.erasing) {
        radius = Math.ceil(radius);
        let somethingChanged = false;
        for (let i = y - radius; i <= y + radius; i++) {
            for (let j = x - radius; j <= x + radius; j++) {
                if (i < 0 || i >= this.canvas.height || j < 0 || j >= this.canvas.width) {
                    continue;
                }
                let dx = j - x;
                let dy = i - y;
                let colorHex = primary ? getPaintbrushPrimaryColor() : getPaintbrushSecondaryColor();
                let r = parseInt(colorHex.slice(1, 3), 16);
                let g = parseInt(colorHex.slice(3, 5), 16);
                let b = parseInt(colorHex.slice(5, 7), 16);
                let a = erasing ? 0 : 255;
                if (dx * dx + dy * dy <= radius * radius) {
                    let compressed = i * this.canvas.width + j;
                    this.board.data[compressed * 4] = r;
                    this.board.data[compressed * 4 + 1] = g;
                    this.board.data[compressed * 4 + 2] = b;
                    this.board.data[compressed * 4 + 3] = a;
                    somethingChanged = true;
                }
            }
        }
    }
    finishStroke(size = Telemetry.entries["cursor/size"] * 50, erasing = this.erasing) {
        let dt;
        if (this.prevTime == -1) {
            let currentTime = performance.now();
            dt = 0;
            this.prevTime = currentTime;
        }
        else {
            let currentTime = performance.now();
            dt = currentTime - this.prevTime;
            this.prevTime = currentTime;
        }
        while (this.stroke.size() > 1) {
            let point1 = this.stroke.popleft();
            let point2 = this.stroke.left();
            let dist = Math.sqrt(Math.pow((point2 % this.canvas.width) - (point1 % this.canvas.width), 2) + Math.pow(Math.floor(point2 / this.canvas.width) - Math.floor(point1 / this.canvas.width), 2));
            let steps = Math.ceil(dist);
            // let bellAmp = Math.max(1, dist / 1000);
            // let bellFunc = (x: number) => bellAmp * Math.exp(-x*x);
            // let bellStep = 4/steps;
            let yGap = (point2 / this.canvas.width - point1 / this.canvas.width) / steps;
            let xGap = (point2 % this.canvas.width - point1 % this.canvas.width) / steps;
            for (let j = 0; j <= steps; j++) {
                let x = Math.floor((point1 % this.hiddenCanvas.width) + j * xGap);
                let y = Math.floor(Math.floor(point1 / this.hiddenCanvas.width) + j * yGap);
                // let r = size - size * bellFunc(j * bellStep - 2);
                let r = size;
                if (dt > 0) {
                    let v = dist / dt;
                    console.log("v: " + v);
                    v = Math.min(v, 10);
                    r -= r * 0.5 * (v / 10);
                }
                r = Math.max(1, r);
                if (!this.mirroring) {
                    this.circle(x, y, r, true, erasing);
                }
                else {
                    let secAngle = Math.PI * 2 / this.mirrorCnt;
                    let [mag, theta] = this.getPolar(x, y);
                    for (let i = 0; i < this.mirrorCnt; i++) {
                        let ntheta = theta + i * secAngle;
                        let [nx, ny] = this.getCartesian(mag, ntheta);
                        if (nx < 0 || nx > this.hiddenCanvas.width - 1 || ny < 0 || ny > this.hiddenCanvas.height - 1)
                            continue;
                        this.circle(nx, ny, r, true, erasing);
                    }
                }
            }
        }
    }
    flushStroke() {
        let w = this.hiddenCanvas.width;
        let h = this.hiddenCanvas.height;
        this.finishStroke();
        let point = this.stroke.popleft();
        let x = Math.floor(point % w);
        let y = Math.floor(point / w);
        let r = 50 * Telemetry.entries["cursor/size"];
        if (!this.mirroring) {
            this.circle(x, y, r);
        }
        else {
            let secAngle = Math.PI * 2 / this.mirrorCnt;
            let [mag, theta] = this.getPolar(x, y);
            for (let i = 0; i < this.mirrorCnt; i++) {
                let ntheta = theta + i * secAngle;
                let [nx, ny] = this.getCartesian(mag, ntheta);
                if (nx < 0 || nx > this.hiddenCanvas.width - 1 || ny < 0 || ny > this.hiddenCanvas.height - 1)
                    continue;
                this.circle(nx, ny, r);
            }
        }
    }
    getCartesian(mag, theta) {
        let w = this.hiddenCanvas.width;
        let h = this.hiddenCanvas.height;
        let center = [Math.floor(w / 2), Math.floor(h / 2)];
        let dx = mag * Math.cos(theta);
        let dy = mag * Math.sin(theta);
        return [Math.round(center[0] + dx), Math.round(center[1] + dy)];
    }
    getPolar(x, y) {
        let w = this.hiddenCanvas.width;
        let h = this.hiddenCanvas.height;
        let center = [Math.floor(w / 2), Math.floor(h / 2)];
        let dx = x - center[0];
        let dy = y - center[1];
        let mag = Math.hypot(dx, dy);
        let theta = Math.atan2(dy, dx);
        return [mag, theta];
    }
    clearStroke() {
        this.stroke.clear();
        this.prevTime = -1;
    }
    containsNotDefault() {
        for (let i = 0; i < this.board.data.length; i += 4) {
            let r = this.board.data[i];
            let g = this.board.data[i + 1];
            let b = this.board.data[i + 2];
            let a = this.board.data[i + 3];
            if (r !== 0 || g !== 0 || b !== 0 || a !== 0) {
                return true;
            }
        }
        return false;
    }
    clearBoard() {
        for (let i = 0; i < this.board.data.length; i++) {
            this.board.data[i] = 0;
        }
    }
    putImageData() {
        this.hiddenCtx.putImageData(this.board, 0, 0);
        this.ctx.drawImage(this.hiddenCanvas, 0, 0);
    }
    setStates() {
        const selectedTool = document.querySelector('input[name="drawing"]:checked').value;
        if (selectedTool === "pencil") {
            this.state = DrawingStates.Drawing;
        }
        else if (selectedTool === "color-picker") {
            this.state = DrawingStates.EyeDropping;
        }
        else if (selectedTool === "fill") {
            this.state = DrawingStates.Filling;
        }
        else {
            this.state = DrawingStates.Idle;
        }
        const erasing = document.getElementById("eraser-checkbox").checked;
        const mirror = document.getElementById("mirror-checkbox").checked;
        const pressure = document.getElementById("pressure-checkbox").checked;
        this.erasing = erasing;
        this.mirroring = mirror;
        this.pressure = pressure;
    }
    // public putImageData() {
    //     this.ctx.putImageData(this.board, 0, 0);
    //     //console.log("putImageData called");
    // }
    mouseMove() {
    }
    mouseHold() {
        if (this.state === DrawingStates.Drawing) {
            this.recordStrokePoint();
            this.finishStroke();
        }
    }
    mouseUp() {
        if (this.state === DrawingStates.Drawing) {
            this.flushStroke();
            this.clearStroke();
        }
    }
    mouseClick() {
        if (this.state === DrawingStates.EyeDropping) {
            this.eyeDrop();
        }
        else if (this.state === DrawingStates.Filling) {
            this.fill(this.erasing);
        }
        else if (this.state === DrawingStates.Drawing) {
            // this.flushStroke();
        }
    }
    keyPress(key) {
        if (this.mirroring) {
            if (key === "ArrowUp") {
                if (this.mirrorCnt == 16)
                    return;
                this.mirrorCnt++;
                Notifications.notify("Mirror sides increased!");
            }
            else if (key === "ArrowDown") {
                if (this.mirrorCnt == 1)
                    return;
                this.mirrorCnt--;
                Notifications.notify("Mirror sides decreased!");
            }
        }
        if (key === "\\") {
            this.clearBoard();
        }
    }
}
//# sourceMappingURL=DrawingTool.js.map