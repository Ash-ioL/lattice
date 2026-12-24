import { Deque } from "./components/Deque.js";
export declare class Notifications {
    static notificationContainer: HTMLDivElement;
    static notificationQueue: Deque<HTMLDivElement>;
    static notify(message: string, duration?: number, color?: string): void;
}
//# sourceMappingURL=notifications.d.ts.map