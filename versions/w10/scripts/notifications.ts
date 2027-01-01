import { Deque } from "./components/Deque.js";

export class Notifications {
    static notificationContainer: HTMLDivElement = document.getElementById("notos") as HTMLDivElement;
    static notificationQueue: Deque<HTMLDivElement> = new Deque();
    static notify(message: string, duration: number = 3000, color: string = "darkblue") {
        const notification = document.createElement("div");
        notification.classList.add("noto");
        notification.textContent = message;
        notification.style.backgroundColor = color;
        Notifications.notificationQueue.push(notification);
        Notifications.notificationContainer.appendChild(notification);
        Notifications.notificationContainer.style.height = `${Notifications.notificationQueue.size() * 50}px`;
        setTimeout(() => {
            notification.classList.add("show");
        }, 0.1);
        setTimeout(() => {
            notification.classList.remove("show");
        }, duration);
        setTimeout(() => {
            notification.remove();
            Notifications.notificationQueue.popleft();
            Notifications.notificationContainer.style.height = `${Notifications.notificationQueue.size() * 50}px`;
        }, duration + 5000);
    }
}