
const notificationKey = "girgiirNotifications";

function getNotifications() {
    try {
        return JSON.parse(localStorage.getItem(notificationKey)) || [];
    } catch (error) {
        console.error("Could not read notifications:", error);
        return [];
    }
}

function saveNotifications(notifications) {
    localStorage.setItem(notificationKey, JSON.stringify(notifications));
}

function addNotification(message, type = "info") {
    const notifications = getNotifications();

    notifications.unshift({
        id: Date.now(),
        message,
        type,
        read: false,
        date: new Date().toLocaleString()
    });

    saveNotifications(notifications);
    displayNotifications();
}

function displayNotifications() {
    const list = document.getElementById("notificationList");
    const count = document.getElementById("notificationCount");

    if (!list || !count) return;

    const notifications = getNotifications();

    count.textContent = notifications.filter(n => !n.read).length;
    list.innerHTML = "";

    if (notifications.length === 0) {
        list.textContent = "No notifications yet.";
        return;
    }

    notifications.forEach(item => {
        const div = document.createElement("div");
        div.className = "notification-item";

        const message = document.createElement("p");
        message.textContent = item.message;

        const date = document.createElement("small");
        date.textContent = item.date;

        const button = document.createElement("button");
        button.textContent = item.read ? "Read" : "Mark as read";
        button.disabled = item.read;
        button.onclick = () => markNotificationRead(item.id);

        div.append(message, date, button);
        list.appendChild(div);
    });
}

function markNotificationRead(id) {
    const notifications = getNotifications();

    notifications.forEach(item => {
        if (item.id === id) item.read = true;
    });

    saveNotifications(notifications);
    displayNotifications();
}

function markAllNotificationsRead() {
    const notifications = getNotifications();

    notifications.forEach(item => item.read = true);

    saveNotifications(notifications);
    displayNotifications();
}

function clearNotifications() {
    saveNotifications([]);
    displayNotifications();
}

function toggleNotifications() {
    const panel = document.getElementById("notificationPanel");

    if (!panel) {
        alert("Notification panel not found. Check your HTML.");
        return;
    }

    panel.classList.toggle("active");
    displayNotifications();
}

function createTestNotification() {
    addNotification("Welcome to GIRGIIR notifications!", "info");
}

document.addEventListener("DOMContentLoaded", displayNotifications);
