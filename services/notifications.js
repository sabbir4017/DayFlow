import * as Notifications from "expo-notifications";

// Notification display configuration
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Request notification permission
export const requestNotificationPermission = async () => {
  try {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    return finalStatus === "granted";
  } catch (error) {
    console.error("Permission error:", error);
    return false;
  }
};

// Create Android notification channel
export const configureNotificationChannel = async (soundEnabled = true) => {
  try {
    const channelId = soundEnabled
      ? "dayflow-reminders-sound-v2"
      : "dayflow-reminders-silent-v2";

    await Notifications.setNotificationChannelAsync(channelId, {
      name: soundEnabled ? "Task Reminders" : "Silent Task Reminders",
      importance: Notifications.AndroidImportance.HIGH,
      sound: soundEnabled ? "default" : null,
      vibrationPattern: soundEnabled ? [0, 250, 250, 250] : null,
      enableVibrate: soundEnabled,
    });

    return channelId;
  } catch (error) {
    console.error("Channel configuration error:", error);
    return null;
  }
};

// Test notification after 10 seconds
export const scheduleTestNotification = async () => {
  try {
    const hasPermission = await requestNotificationPermission();

    if (!hasPermission) {
      console.log("Notification permission denied");
      return null;
    }

    const channelId = await configureNotificationChannel(true);

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: "DayFlow Reminder 🔔",
        body: "Your notification system is working!",
        sound: "default",
        channelId,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 10,
        channelId,
      },
    });

    console.log("Test notification scheduled:", notificationId);
    return notificationId;
  } catch (error) {
    console.error("Test notification error:", error);
    return null;
  }
};

// Schedule task reminder
export const scheduleTaskReminder = async (task, settings = {}) => {
  try {
    const hasPermission = await requestNotificationPermission();

    if (!hasPermission) {
      console.log("Notification permission denied");
      return null;
    }

    if (!task.date || !task.time) {
      console.log("Task date or time is missing");
      return null;
    }

    const reminderMinutes = settings.reminderMinutes ?? 5;
    const soundEnabled = settings.soundEnabled !== false;

    const channelId = await configureNotificationChannel(soundEnabled);

    if (!channelId) {
      return null;
    }

    const [year, month, day] = task.date.split("-").map(Number);

    const [time, period] = task.time.split(" ");
    let [hour, minute] = time.split(":").map(Number);

    if (period === "PM" && hour !== 12) {
      hour += 12;
    }

    if (period === "AM" && hour === 12) {
      hour = 0;
    }

    const taskDate = new Date(year, month - 1, day, hour, minute);

    const reminderDate = new Date(
      taskDate.getTime() - reminderMinutes * 60 * 1000,
    );

    if (reminderDate <= new Date()) {
      console.log("Reminder time has already passed");
      return null;
    }

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: "DayFlow Reminder 🔔",
        body: `Your task "${task.title}" starts in ${reminderMinutes} minutes!`,
        sound: soundEnabled ? "default" : null,
        channelId,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: reminderDate,
        channelId,
      },
    });

    console.log("Task reminder scheduled:", notificationId);

    return notificationId;
  } catch (error) {
    console.error("Task reminder error:", error);
    return null;
  }
};

// Cancel task reminder
export const cancelTaskReminder = async (notificationId) => {
  if (!notificationId) return;

  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
    console.log("Reminder cancelled:", notificationId);
  } catch (error) {
    console.error("Reminder cancellation error:", error);
  }
};
