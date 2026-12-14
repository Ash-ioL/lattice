import { CursorMode, ctx, currentCursorMode, getCtx, getParticleManager } from "./main.js";
import { ColorUtil, DrawUtil, RandomUtil, MouseUtil} from "./util.js";
import { setForeverEvent, setMouseEvents, resetForeverEvent, isMouseDown, resetKeyboardEvents2, resetMouseEvents1 } from "./events.js";
import { scrollY } from "./events.js";
import type { ForeverEvent, MouseEvents } from "./events.js";
import { getColor, getPaintbrushPrimaryColor, getPaintbrushSecondaryColor, getPrimaryColor, getSecondaryColor } from "./input.js";
import Particle from "./components/Particle.js";
import ParticleManager from "./components/ParticleManager.js";
import { Icons } from "./components/Icons.js";
import { Telemetry } from "./telemetryManager.js";

let cursorModeVars = {
    prevScroll: window.scrollY
}

let cursorManager = new ParticleManager(getCtx());



export function initCursor(ctx: CanvasRenderingContext2D, currentCursorMode: CursorMode) {
    cursorManager.clearAll();
    resetForeverEvent();
    resetMouseEvents1();
    resetKeyboardEvents2();
    cursorModeVars.prevScroll = window.scrollY;
    let prevDx = -1;

    //if (currentCursorMode === CursorMode.Debug) {
    Icons.addMetric("Brush Size Scale", () => "" + Math.floor(Telemetry.entries["cursor/size"] * 100) / 100);
    Icons.addControl(
        Icons.getControl(
            Icons.getScroll(),
            "Adjust Size"
        ),
    )

    const newForeverEvent: ForeverEvent = {
        run() {
            let scrollScale = 1000; // bigger scale means finer
            let startProporton = 0.2;
            let scaledProporton = startProporton * scrollScale;

            let dScroll = cursorModeVars.prevScroll - scrollY;
            
            if (dScroll > scrollScale - scaledProporton) {
                cursorModeVars.prevScroll = scrollY + scrollScale - scaledProporton;
                // scrollScale - scaleProprtoin = prevscorll - scrolly
                // prevscroll = scrollScale + scrollY - scaleProption
                dScroll = scrollScale-scaledProporton;
            } else if (dScroll < -scaledProporton) {
                cursorModeVars.prevScroll = scrollY - scaledProporton;
                // -scalledproportion = prevscroll - scrollY
                // prevScroll = scrollY - scaledProporton
                dScroll = -scaledProporton;
            }
            dScroll += scaledProporton;

            Telemetry.entries["cursor/size"] = dScroll / scrollScale;
            console.log("cursor size: " + Telemetry.entries["cursor/size"]);
        }
    }
    setForeverEvent (
        newForeverEvent
    );

    if (currentCursorMode === CursorMode.None) {
        // Nothing
    } else if (currentCursorMode === CursorMode.ClickDots) {
        const newMouseEvents: MouseEvents = {
            click() {
                const dot = new Particle(ctx, MouseUtil.x()!, MouseUtil.y()!, 0, 0, RandomUtil.randInt(10, 15) * (Telemetry.entries["cursor/size"] + 0.1), 0, false);
                cursorManager.add(dot);
            },
            move() {

            },
            hold() {

            },
            scroll() {},
        };
        setMouseEvents(
            newMouseEvents
        );
        resetForeverEvent();
    } else if (currentCursorMode === CursorMode.HoldDots) {
        const newMouseEvents: MouseEvents = {
            click() {
                const dot = new Particle(ctx, MouseUtil.x()!, MouseUtil.y()!, 0, 0, RandomUtil.randInt(10, 15) * (Telemetry.entries["cursor/size"] + 0.1), 0, false);
                cursorManager.add(dot);
            },
            move() {
               
            },
            hold() {
                const dot = new Particle(ctx, MouseUtil.x()!, MouseUtil.y()!, 0, 0, RandomUtil.randInt(10, 15) * (Telemetry.entries["cursor/size"] + 0.1), 0, false);
                cursorManager.add(dot);
            },
            scroll() {},
        };
        setMouseEvents(
            newMouseEvents
        );
        resetForeverEvent();
    } else if (currentCursorMode === CursorMode.Flashlight) {
        
    } else if (currentCursorMode === CursorMode.Expel) {
        const newMouseEvents: MouseEvents = {
            click() {
                
            },
            move() {
                if (MouseUtil.x() === undefined || MouseUtil.y() === undefined) return;
                const vx = Math.random() * 30 * (Math.random() < 0.5 ? -1 : 1);
                const vy = Math.random() * 30 * (Math.random() < 0.5 ? -1 : 1);
                const dot = new Particle(ctx, MouseUtil.x()!, MouseUtil.y()!, vx, vy, RandomUtil.randInt(10, 15) * (Telemetry.entries["cursor/size"] + 0.1), -2, false);
                cursorManager.add(dot);
            },
            hold() {

            },
            scroll() {},
        };
        setMouseEvents(
            newMouseEvents
        );
    } else if (currentCursorMode === CursorMode.SlowDrift) {
        const vx = Math.random() * 10 * (Math.random() < 0.5 ? -1 : 1);
        const vy = Math.random() * 10 * (Math.random() < 0.5 ? -1 : 1);
        const newMouseEvents: MouseEvents = {
            click() {
                
            },
            move() {
                if (MouseUtil.x() === undefined || MouseUtil.y() === undefined) return;
                const dot = new Particle(ctx, MouseUtil.x()!, MouseUtil.y()!, vx, vy, RandomUtil.randInt(10, 15) * (Telemetry.entries["cursor/size"] + 0.1), -0.5, false);
                cursorManager.add(dot);
            },
            hold() {

            },
            scroll() {},
        };
        setMouseEvents(
            newMouseEvents
        );
    } else if (currentCursorMode === CursorMode.Constellations) {
        const newMouseEvents: MouseEvents = {
            click() {
                
            },
            move() {
                if (MouseUtil.x() === undefined || MouseUtil.y() === undefined) return;
                const vx = Math.random() * 50 * (Math.random() < 0.5 ? -1 : 1);
                const vy = Math.random() * 50 * (Math.random() < 0.5 ? -1 : 1);
                const dot = new Particle(ctx, MouseUtil.x()!, MouseUtil.y()!, vx, vy, RandomUtil.randInt(10, 15) * (Telemetry.entries["cursor/size"] + 0.1), -5, false);
                cursorManager.add(dot);
            },
            hold() {

            },
            scroll() {},
        };
        setMouseEvents(
            newMouseEvents
        );
    }
}

export function drawCursor() {
    if (currentCursorMode == CursorMode.Constellations) {
        cursorManager.drawAllLines(getSecondaryColor());
        cursorManager.drawAll(getPaintbrushPrimaryColor(), getPaintbrushSecondaryColor());
    } else if (currentCursorMode == CursorMode.Flashlight) {
        if (MouseUtil.x() !== undefined && MouseUtil.y() !== undefined) {
            cursorManager.clearAll();   
            const dot = new Particle(ctx, MouseUtil.x()!, MouseUtil.y()!, 0, 0, (Telemetry.entries["cursor/size"])*200 + 20, 0, false);
            cursorManager.add(dot);
        }
        cursorManager.drawAll(getPaintbrushPrimaryColor() + "80", null);  
    } else {
        cursorManager.drawAll(getPaintbrushPrimaryColor());
    }
}

export function switchCursor() {
    cursorModeVars.prevScroll = window.scrollY;
}
