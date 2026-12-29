import useSWR from "swr";
import { notificationsService } from "../../service/notifications";

export function useNotifications() {
	return useSWR(["notifications"], async () => {
		const response = await notificationsService.getNotifications();
		return response.data;
	});
}

export function useNotificationActions() {
	return {
		readAll: () => notificationsService.readNotifications(),
		clearAll: () => notificationsService.clearNotifications(),
	};
}
