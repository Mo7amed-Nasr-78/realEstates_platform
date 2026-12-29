import { privateHttpClient } from "../client/privateHttpClient";

class NotificationsService {
	getNotifications() {
		return privateHttpClient.get("/api/notification/get");
	}

	readNotifications() {
		return privateHttpClient.put("/api/notification/read", null);
	}

	clearNotifications() {
		return privateHttpClient.delete("/api/notification/clearAll");
	}
}

export const notificationsService = new NotificationsService();
