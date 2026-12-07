import { useEffect, useState } from "react";
import { Alert, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AddTaskModal from "./components/AddTaskModal";
import COLORS from "./constants/colors";
import HomeScreen from "./screens/HomeScreen";
import SettingsScreen from "./screens/SettingsScreen";

import {
  addTaskToDatabase,
  deleteTaskFromDatabase,
  editTaskInDatabase,
  getAppSettings,
  initializeDatabase,
  saveAppSettings,
  saveNotificationId,
  updateTaskStatus,
} from "./services/database";

import {
  cancelTaskReminder,
  scheduleTaskReminder,
} from "./services/notifications";

import initialTasks from "./constants/initialTasks";
import styles from "./styles/styles";

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [modalVisible, setModalVisible] = useState(false);

  const [currentScreen, setCurrentScreen] = useState("home");

  const [settings, setSettings] = useState({
    reminderMinutes: 5,
    soundEnabled: true,
  });

  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("");

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [calendarMonth, setCalendarMonth] = useState(new Date());
  const [viewDate, setViewDate] = useState(new Date());

  const [selectedHour, setSelectedHour] = useState("09");
  const [selectedMinute, setSelectedMinute] = useState("00");
  const [selectedPeriod, setSelectedPeriod] = useState("AM");

  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    const loadAppData = async () => {
      try {
        const savedTasks = await initializeDatabase(initialTasks);

        if (savedTasks !== null) {
          setTasks(savedTasks);
        }

        const savedSettings = await getAppSettings();
        setSettings(savedSettings);
      } catch (error) {
        console.error("App loading error:", error);
      }
    };

    loadAppData();
  }, []);

  const selectedDateString = [
    viewDate.getFullYear(),
    String(viewDate.getMonth() + 1).padStart(2, "0"),
    String(viewDate.getDate()).padStart(2, "0"),
  ].join("-");

  const filteredTasks = tasks.filter(
    (task) => task.date === selectedDateString,
  );

  const completedCount = filteredTasks.filter((task) => task.completed).length;

  const progress =
    filteredTasks.length === 0
      ? 0
      : (completedCount / filteredTasks.length) * 100;

  const goToPreviousMonth = () => {
    setCalendarMonth(
      (previousMonth) =>
        new Date(previousMonth.getFullYear(), previousMonth.getMonth() - 1, 1),
    );
  };

  const goToNextMonth = () => {
    setCalendarMonth(
      (previousMonth) =>
        new Date(previousMonth.getFullYear(), previousMonth.getMonth() + 1, 1),
    );
  };

  const getCalendarDays = () => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const toggleTask = async (id) => {
    try {
      const task = tasks.find((item) => item.id === id);
      if (!task) return;

      const updatedStatus = !task.completed;
      let notificationId = task.notificationId;

      if (updatedStatus) {
        await cancelTaskReminder(notificationId);
        notificationId = null;
      } else {
        notificationId =
          task.date && task.time
            ? await scheduleTaskReminder(task, settings)
            : null;
      }

      await updateTaskStatus(id, updatedStatus);
      await saveNotificationId(id, notificationId);

      setTasks((previousTasks) =>
        previousTasks.map((item) =>
          item.id === id
            ? {
                ...item,
                completed: updatedStatus,
                notificationId,
              }
            : item,
        ),
      );
    } catch (error) {
      console.error("Task update error:", error);
      Alert.alert("Error", "Could not update task.");
    }
  };

  const openEditTask = (task) => {
    setEditingTask(task);
    setNewTitle(task.title);
    setNewCategory(task.category);

    setSelectedDate(new Date(`${task.date}T12:00:00`));
    setCalendarMonth(new Date(`${task.date}T12:00:00`));

    const [time, period] = task.time.split(" ");
    const [hour, minute] = time.split(":");

    setSelectedHour(hour);
    setSelectedMinute(minute);
    setSelectedPeriod(period);

    setModalVisible(true);
  };

  const updateTask = async () => {
    if (!newTitle.trim()) {
      Alert.alert("Missing Information", "Please enter a task title.");
      return;
    }

    try {
      const updatedTask = {
        ...editingTask,
        title: newTitle.trim(),
        category: newCategory.trim() || "General",
        date: [
          selectedDate.getFullYear(),
          String(selectedDate.getMonth() + 1).padStart(2, "0"),
          String(selectedDate.getDate()).padStart(2, "0"),
        ].join("-"),
        time: `${selectedHour}:${selectedMinute} ${selectedPeriod}`,
      };

      await cancelTaskReminder(editingTask.notificationId);

      const notificationId = updatedTask.completed
        ? null
        : await scheduleTaskReminder(updatedTask, settings);

      updatedTask.notificationId = notificationId;

      await editTaskInDatabase(updatedTask);
      await saveNotificationId(updatedTask.id, notificationId);

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === updatedTask.id ? updatedTask : task,
        ),
      );

      setEditingTask(null);
      setNewTitle("");
      setNewCategory("");
      setModalVisible(false);

      console.log("Task updated successfully!");
    } catch (error) {
      console.error("Task update error:", error);
      Alert.alert("Error", "Could not update task.");
    }
  };

  const deleteTask = (id) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            const task = tasks.find((item) => item.id === id);

            if (task?.notificationId) {
              await cancelTaskReminder(task.notificationId);
            }

            await deleteTaskFromDatabase(id);

            setTasks((previousTasks) =>
              previousTasks.filter((item) => item.id !== id),
            );

            console.log("Task and reminder deleted successfully!");
          } catch (error) {
            console.error("Task delete error:", error);
            Alert.alert("Error", "Could not delete task.");
          }
        },
      },
    ]);
  };

  const addTask = async () => {
    if (!newTitle.trim()) {
      Alert.alert("Missing Information", "Please enter a task title.");
      return;
    }

    try {
      const newTask = {
        id: Date.now().toString(),
        title: newTitle.trim(),
        category: newCategory.trim() || "General",
        date: [
          selectedDate.getFullYear(),
          String(selectedDate.getMonth() + 1).padStart(2, "0"),
          String(selectedDate.getDate()).padStart(2, "0"),
        ].join("-"),
        time: `${selectedHour}:${selectedMinute} ${selectedPeriod}`,
        completed: false,
      };

      await addTaskToDatabase(newTask);

      const notificationId = await scheduleTaskReminder(newTask, settings);

      if (notificationId) {
        await saveNotificationId(newTask.id, notificationId);
      }

      setTasks((previousTasks) => [
        ...previousTasks,
        { ...newTask, notificationId },
      ]);

      setNewTitle("");
      setNewCategory("");
      setModalVisible(false);

      console.log("Task saved successfully!");
      console.log("Reminder ID:", notificationId);
    } catch (error) {
      console.error("Task save error:", error);
      Alert.alert("Error", "Could not save task.");
    }
  };

  // Save settings and reschedule existing reminders
  const handleSaveSettings = async () => {
    try {
      await saveAppSettings(settings);

      const updatedTasks = [...tasks];

      for (let i = 0; i < updatedTasks.length; i++) {
        const task = updatedTasks[i];

        if (task.completed) continue;

        if (task.notificationId) {
          await cancelTaskReminder(task.notificationId);
        }

        let notificationId = null;

        if (task.date && task.time) {
          notificationId = await scheduleTaskReminder(task, settings);
        }

        await saveNotificationId(task.id, notificationId);

        updatedTasks[i] = {
          ...task,
          notificationId,
        };
      }

      setTasks(updatedTasks);
      setCurrentScreen("home");

      Alert.alert("Success", "Your settings have been saved!");
    } catch (error) {
      console.error("Settings save error:", error);
      Alert.alert("Error", "Could not save settings.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {currentScreen === "home" ? (
        <>
          <HomeScreen
            tasks={filteredTasks}
            viewDate={viewDate}
            setViewDate={setViewDate}
            completedCount={completedCount}
            progress={progress}
            COLORS={COLORS}
            styles={styles}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            openEditTask={openEditTask}
            onOpenSettings={() => setCurrentScreen("settings")}
            setModalVisible={(visible) => {
              if (visible) {
                setEditingTask(null);
                setNewTitle("");
                setNewCategory("");
                setSelectedDate(viewDate);
                setCalendarMonth(viewDate);
              }

              setModalVisible(visible);
            }}
          />

          <AddTaskModal
            modalVisible={modalVisible}
            setModalVisible={setModalVisible}
            newTitle={newTitle}
            setNewTitle={setNewTitle}
            newCategory={newCategory}
            setNewCategory={setNewCategory}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            calendarMonth={calendarMonth}
            goToPreviousMonth={goToPreviousMonth}
            goToNextMonth={goToNextMonth}
            getCalendarDays={getCalendarDays}
            selectedHour={selectedHour}
            setSelectedHour={setSelectedHour}
            selectedMinute={selectedMinute}
            setSelectedMinute={setSelectedMinute}
            selectedPeriod={selectedPeriod}
            setSelectedPeriod={setSelectedPeriod}
            COLORS={COLORS}
            styles={styles}
            addTask={addTask}
            updateTask={updateTask}
            editingTask={editingTask}
          />
        </>
      ) : (
        <SettingsScreen
          settings={settings}
          setSettings={setSettings}
          COLORS={COLORS}
          onBack={() => setCurrentScreen("home")}
          onSave={handleSaveSettings}
        />
      )}
    </SafeAreaView>
  );
}
