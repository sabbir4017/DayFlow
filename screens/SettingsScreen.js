import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, Switch, Text, View } from "react-native";
import { requestNotificationPermission } from "../services/notifications";

const OPTIONS = [
  { label: "5 minutes", value: 5 },
  { label: "10 minutes", value: 10 },
  { label: "15 minutes", value: 15 },
  { label: "30 minutes", value: 30 },
  { label: "1 hour", value: 60 },
];

export default function SettingsScreen({
  settings,
  setSettings,
  COLORS,
  onBack,
  onSave,
}) {
  const [permission, setPermission] = useState("Checking...");

  useEffect(() => {
    checkPermission();
  }, []);

  const checkPermission = async () => {
    try {
      const Notifications = require("expo-notifications");
      const result = await Notifications.getPermissionsAsync();
      setPermission(result.granted ? "Allowed" : "Not allowed");
    } catch {
      setPermission("Unavailable");
    }
  };

  const changePermission = async () => {
    const granted = await requestNotificationPermission();
    setPermission(granted ? "Allowed" : "Not allowed");

    if (!granted) {
      Alert.alert(
        "Permission required",
        "Please enable notifications from your phone settings.",
      );
    }
  };

  const updateSetting = (key, value) => {
    setSettings((previous) => ({ ...previous, [key]: value }));
  };

  const styles = {
    page: { flex: 1, backgroundColor: COLORS.background, padding: 20 },
    heading: { color: COLORS.text, fontSize: 26, fontWeight: "bold" },
    subtitle: { color: COLORS.secondaryText, marginTop: 6, marginBottom: 25 },
    card: {
      backgroundColor: COLORS.card,
      borderRadius: 16,
      padding: 18,
      marginBottom: 18,
    },
    title: {
      color: COLORS.text,
      fontSize: 17,
      fontWeight: "bold",
      marginBottom: 14,
    },
    description: {
      color: COLORS.secondaryText,
      fontSize: 13,
      marginBottom: 15,
    },
    option: {
      padding: 13,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: COLORS.border,
      marginBottom: 9,
    },
    selected: {
      backgroundColor: COLORS.primary,
      borderColor: COLORS.primary,
    },
    optionText: { color: COLORS.text, fontWeight: "600" },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    permission: { color: COLORS.green, fontWeight: "bold" },
    button: {
      backgroundColor: COLORS.primary,
      padding: 16,
      borderRadius: 14,
      alignItems: "center",
      marginTop: 5,
    },
    buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
    back: { color: COLORS.secondaryText, fontSize: 16, marginBottom: 22 },
  };

  return (
    <ScrollView style={styles.page} showsVerticalScrollIndicator={false}>
      <Pressable onPress={onBack}>
        <Text style={styles.back}>‹ Back to Home</Text>
      </Pressable>

      <Text style={styles.heading}>Settings ⚙️</Text>
      <Text style={styles.subtitle}>Customize your DayFlow experience.</Text>

      <View style={styles.card}>
        <Text style={styles.title}>Reminder Interval 🔔</Text>
        <Text style={styles.description}>
          Choose how long before a task you want to receive a reminder.
        </Text>

        {OPTIONS.map((option) => (
          <Pressable
            key={option.value}
            onPress={() => updateSetting("reminderMinutes", option.value)}
            style={[
              styles.option,
              settings.reminderMinutes === option.value && styles.selected,
            ]}
          >
            <Text style={styles.optionText}>
              {settings.reminderMinutes === option.value ? "✓  " : ""}
              {option.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={styles.title}>Notification Sound 🔊</Text>
            <Text style={styles.description}>
              Play a sound when a reminder arrives.
            </Text>
          </View>

          <Switch
            value={settings.soundEnabled}
            onValueChange={(value) => updateSetting("soundEnabled", value)}
            trackColor={{ false: COLORS.border, true: COLORS.primary }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Notification Permission</Text>

        <View style={styles.row}>
          <Text style={{ color: COLORS.secondaryText }}>Status</Text>
          <Text style={styles.permission}>{permission}</Text>
        </View>

        <Pressable
          onPress={changePermission}
          style={[styles.option, { marginTop: 15 }]}
        >
          <Text style={styles.optionText}>Check / Request Permission</Text>
        </Pressable>
      </View>

      <Pressable style={styles.button} onPress={onSave}>
        <Text style={styles.buttonText}>Save Settings</Text>
      </Pressable>

      <View style={{ height: 35 }} />
    </ScrollView>
  );
}
