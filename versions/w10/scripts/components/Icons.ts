import type { Supplier } from "./Supplier.js";

export class Icons {
    static backgroundMetricContainer: HTMLDivElement = document.getElementById("background-metrics") as HTMLDivElement;
    static cursorMetricContainer: HTMLDivElement = document.getElementById("cursor-metrics") as HTMLDivElement;
    static backgroundControlsContainer: HTMLDivElement = document.getElementById("background-controls") as HTMLDivElement;
    static cursorControlsContainer: HTMLDivElement = document.getElementById("cursor-controls") as HTMLDivElement;

    static backgroundMetricList: Array<Metric<any>> = [];
    static cursorMetricList: Array<Metric<any>> = [];

    static getA() {
        return '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="A" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M24 41l8-19 8 19m-13-6h10" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }
    static getW() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="W" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M20 22l5 19 7-13 7 13 5-19" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }
    static getS() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="S" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M39 25c-3-5-14-5-14 1 0 7 14 3 14 10 0 6-11 7-15 2" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }
    static getD() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="D" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M25 41V22h6a9.5 9.5 0 0 1 0 19z" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }
    static getB() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="B" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M25 41V22h8a4.75 4.75 0 0 1 0 9.5h-8m8 0h1a4.75 4.75 0 0 1 0 9.5h-9" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }
    static get1() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="1" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M26 27l6-5v19m-6 0h12" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }
    static getScroll() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="Scroll-wheel" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="15" y="5" width="34" height="53" rx="17" fill="#fffdf4"></rect><path d="M15 27h34"></path><rect x="28" y="13" width="8" height="19" rx="4" fill="#d8ee75"></rect><path d="M30 20h4m-4 5h4"></path></g></g></svg>';
    }
    static getE() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="E" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M39 22H25v19h14M25 31.5h11" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }
    static getQ() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="Q" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M41 31.5a9 9.5 0 1 1-18 0 9 9.5 0 1 1 18 0zM35 36l7 7" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }
    static getR() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="R" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M25 41V22h8a5 5 0 0 1 0 10h-8m7 0 8 9" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }
    static getC() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="C" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M39 25a9.5 9.5 0 1 0 0 13" fill="none" transform="translate(0 -2)"></path></g></g></svg>'
    }
    static getG() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="G" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M39 25c-5-6-15-3-15 6.5S34 44 40 38v-6h-7" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }
    static getLClick() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="Left-click" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="15" y="5" width="34" height="53" rx="17" fill="#fffdf4"></rect><path d="M15 27v-5A17 17 0 0 1 32 5v22Z" fill="#d8ee75"></path><path d="M15 27h34"></path></g></g></svg>';
    }
    static getV() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="V" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M24 22l8 19 8-19" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }
    static getBackTick() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="Backtick" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M29 22l6 6" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }
    static getUp() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="Up-arrow" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M32 41V22m-7 7 7-7 7 7" fill="none" transform="translate(0 -2)"></path></g></g></svg>'
    }
    static getDown() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="Down-arrow" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M32 22v19m-7-7 7 7 7-7" fill="none" transform="translate(0 -2)"></path></g></g></svg>'
    }
    static getLeft() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="Left-arrow" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M41.5 31.5h-19m7-7-7 7 7 7" fill="none" transform="translate(0 -2)"></path></g></g></svg>'
    }
    static getRight() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="Right-arrow" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M22.5 31.5h19m-7-7 7 7-7 7" fill="none" transform="translate(0 -2)"></path></g></g></svg>'
    }
    static getBackslash() {
        return '<svg class="control-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g id="Backslash" transform="translate(0 0)"><g stroke="#24241e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="52" height="50" rx="12" fill="#24241e"></rect><rect x="6" y="5" width="52" height="48" rx="12" fill="#fffdf4"></rect><path d="M25 22l14 19" fill="none" transform="translate(0 -2)"></path></g></g></svg>';
    }

    static getControl(icon: string, action: string) {
        let div: HTMLDivElement = document.createElement("div");
        div.classList.add("control");
        div.innerHTML = `${icon}<p class="control-key">${action}</p>`
        return div;
    }

    static addBackgroundMetric(key: string, value: Supplier<string>) {
        let div: HTMLDivElement = document.createElement('div');
        div.classList.add('metric');
        div.innerHTML = `<label class="metric-label">${key}</label><p class="metric-value">${value()}</p>`;
        const instance = new Metric(value, div);
        this.backgroundMetricList.push(instance);
        this.backgroundMetricContainer.append(div);
        return div;
    }

    static addCursorMetric(key: string, value: Supplier<string>) {
        let div: HTMLDivElement = document.createElement('div');
        div.classList.add('metric');
        div.innerHTML = `<label class="metric-label">${key}</label><p class="metric-value">${value()}</p>`;
        const instance = new Metric(value, div);
        this.cursorMetricList.push(instance);
        this.cursorMetricContainer.append(div);
        return div;
    }

    static clearBackgroundControls() {
        this.backgroundControlsContainer.innerHTML = '<h2 class="mini-header">Background</h2>';
    }

    static clearBackgroundMetrics() {
        this.backgroundMetricContainer.innerHTML = '<h2 class="mini-header">Background</h2>';
        this.backgroundMetricList = [];
    }

    static clearCursorMetrics() {
        this.cursorMetricContainer.innerHTML = '<h2 class="mini-header">Cursor</h2>';
        this.cursorMetricList = [];
    }
    static clearCursorControls() {
        this.cursorControlsContainer.innerHTML = '<h2 class="mini-header">Cursor</h2>';
    }

    static addBackgroundControl(div: HTMLDivElement) {
        this.backgroundControlsContainer.append(div);
    }
    static addCursorControl(div: HTMLDivElement) {
        this.cursorControlsContainer.append(div);
    }

    static updateMetrics() {
        for (const metric of this.backgroundMetricList) {
            metric.update();
        }
        for (const metric of this.cursorMetricList) {
            metric.update();
        }
    }
}

class Metric<T> {
    val: Supplier<T>;
    div: HTMLDivElement;
    keyDiv: HTMLDivElement;
    valDiv: HTMLDivElement;

    constructor(val: Supplier<T>, div: HTMLDivElement) {
        this.val = val;
        this.div = div;
        this.keyDiv = div.querySelector(".metric-label") as HTMLDivElement;
        this.valDiv = div.querySelector(".metric-value") as HTMLDivElement;
    }

    update() {
        this.valDiv.innerText = "" + this.val();
    }
}

