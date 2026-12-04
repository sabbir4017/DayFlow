import DateTimePicker from "@react-native-community/datetimepicker";
import * as SQLite from "expo-sqlite";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  Alert,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import TaskCard from "./components/TaskCard";

const COLORS = {
  background: "#101014",
  card: "#1D1B25",
  primary: "#7546E8",
  blue: "#2698F5",
  green: "#16C784",
  text: "#FFFFFF",
  secondaryText: "#A1A1AA",
  border: "#302D3A",
  danger: "#FF6B6B",
};

const initialTasks = [
  {
    id: "1",
    title: "Practice DSA",
    time: "09:00 AM",
    category: "Programming",
    completed: true,
  },
  {
    id: "2",
    title: "Study Computer Networks",
    time: "11:00 AM",
    category: "University",
    completed: false,
  },
  {
    id: "3",
    title: "Work on DayFlow Project",
    time: "02:00 PM",
    category: "Development",
    completed: false,
  },
  {
    id: "4",
    title: "Read English",
    time: "05:00 PM",
    category: "Personal",
    completed: false,
  },
];

const initializeDatabase = async () => {
  try {
    const db = await SQLite.openDatabaseAsync("dayflow.db");

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY NOT NULL,
        title TEXT NOT NULL,
        time TEXT,
        category TEXT,
        completed INTEGER DEFAULT 0
      );
    `);

    await db
      .execAsync(
        `
  ALTER TABLE tasks ADD COLUMN date TEXT;
`,
      )
      .catch(() => {});

    const existingTasks = await db.getAllAsync("SELECT * FROM tasks");

    if (existingTasks.length === 0) {
      for (const task of initialTasks) {
        await db.runAsync(
          `INSERT INTO tasks (id, title, time, category, completed)
           VALUES (?, ?, ?, ?, ?)`,
          [
            task.id,
            task.title,
            task.time,
            task.category,
            task.completed ? 1 : 0,
          ],
        );
      }
    }

    const savedTasks = await db.getAllAsync("SELECT * FROM tasks");

    console.log("Tasks loaded from database!");

    return savedTasks.map((task) => ({
      ...task,
      completed: task.completed === 1,
    }));
  } catch (error) {
    console.error("Database error:", error);
    return null;
  }
};

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [modalVisible, setModalVisible] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newTime, setNewTime] = useState("");

  const [newDate, setNewDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [calendarMonth, setCalendarMonth] = useState(new Date());

  const [selectedHour, setSelectedHour] = useState("09");
  const [selectedMinute, setSelectedMinute] = useState("00");
  const [selectedPeriod, setSelectedPeriod] = useState("AM");

  useEffect(() => {
    const loadTasks = async () => {
      const savedTasks = await initializeDatabase();

      if (savedTasks !== null) {
        setTasks(savedTasks);
      }
    };

    loadTasks();
  }, []);

  const completedCount = tasks.filter((task) => task.completed).length;

  const progress =
    tasks.length === 0 ? 0 : (completedCount / tasks.length) * 100;

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);

    if (selectedDate) {
      setNewDate(selectedDate);
    }
  };

  const onTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);

    if (selectedTime) {
      setNewDate((previousDate) => {
        const updatedDate = new Date(previousDate);

        updatedDate.setHours(selectedTime.getHours());
        updatedDate.setMinutes(selectedTime.getMinutes());

        return updatedDate;
      });
    }
  };

  const updateSelectedTime = () => {
    let hour = parseInt(selectedHour, 10);

    if (selectedPeriod === "PM" && hour !== 12) {
      hour += 12;
    }

    if (selectedPeriod === "AM" && hour === 12) {
      hour = 0;
    }

    setNewDate((previousDate) => {
      const updatedDate = new Date(previousDate);
      updatedDate.setHours(hour);
      updatedDate.setMinutes(parseInt(selectedMinute, 10));
      return updatedDate;
    });
  };

  useEffect(() => {
    let hour = parseInt(selectedHour, 10);

    if (selectedPeriod === "PM" && hour !== 12) {
      hour += 12;
    }

    if (selectedPeriod === "AM" && hour === 12) {
      hour = 0;
    }

    setNewDate((previousDate) => {
      const updatedDate = new Date(previousDate);
      updatedDate.setHours(hour);
      updatedDate.setMinutes(parseInt(selectedMinute, 10));
      return updatedDate;
    });
  }, [selectedHour, selectedMinute, selectedPeriod]);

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
      const db = await SQLite.openDatabaseAsync("dayflow.db");

      const task = tasks.find((item) => item.id === id);

      if (!task) return;

      const updatedStatus = !task.completed;

      await db.runAsync("UPDATE tasks SET completed = ? WHERE id = ?", [
        updatedStatus ? 1 : 0,
        id,
      ]);

      setTasks((previousTasks) =>
        previousTasks.map((item) =>
          item.id === id ? { ...item, completed: updatedStatus } : item,
        ),
      );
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
            const db = await SQLite.openDatabaseAsync("dayflow.db");

            await db.runAsync("DELETE FROM tasks WHERE id = ?", [id]);

            setTasks((previousTasks) =>
              previousTasks.filter((task) => task.id !== id),
            );

            console.log("Task deleted successfully!");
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
      const db = await SQLite.openDatabaseAsync("dayflow.db");

      const newTask = {
        id: Date.now().toString(),
        title: newTitle.trim(),
        category: newCategory.trim() || "General",
        date: selectedDate.toISOString().split("T")[0],
        time: `${selectedHour}:${selectedMinute} ${selectedPeriod}`,
        completed: false,
      };
      await db.runAsync(
        `INSERT INTO tasks (id, title, time, category, completed, date)
   VALUES (?, ?, ?, ?, ?, ?)`,
        [
          newTask.id,
          newTask.title,
          newTask.time,
          newTask.category,
          0,
          newTask.date,
        ],
      );

      setTasks((previousTasks) => [...previousTasks, newTask]);

      setNewTitle("");
      setNewCategory("");
      setNewTime("");
      setModalVisible(false);

      console.log("Task saved successfully!");
    } catch (error) {
      console.error("Task save error:", error);
      Alert.alert("Error", "Could not save task.");
    }
  };

  return (
    <>
      {showDatePicker && (
        <DateTimePicker
          value={newDate}
          mode="date"
          display="default"
          onChange={onDateChange}
          minimumDate={new Date()}
        />
      )}

      <SafeAreaView style={styles.safeArea}>
        <StatusBar
          barStyle="light-content"
          backgroundColor={COLORS.background}
        />

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Good Morning 👋</Text>
              <Text style={styles.appTitle}>DayFlow</Text>
              <Text style={styles.subtitle}>
                Plan your day, achieve your goals.
              </Text>
            </View>

            <View style={styles.profileCircle}>
              <Text style={styles.profileText}>S</Text>
            </View>
          </View>

          {/* Progress Card */}
          <View style={styles.progressCard}>
            <Text style={styles.cardHeading}>Today's Progress</Text>

            <View style={styles.progressInfo}>
              <Text style={styles.progressNumber}>{Math.round(progress)}%</Text>
              <Text style={styles.progressDescription}>
                {completedCount} of {tasks.length} tasks completed
              </Text>
            </View>

            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>

            <Text style={styles.progressMessage}>
              {progress === 100 && tasks.length > 0
                ? "Amazing! All tasks completed! 🎉"
                : "Keep going! You're doing great."}
            </Text>
          </View>

          {/* Statistics */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{tasks.length}</Text>
              <Text style={styles.statLabel}>Total Tasks</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: COLORS.green }]}>
                {completedCount}
              </Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: COLORS.blue }]}>
                {tasks.length - completedCount}
              </Text>
              <Text style={styles.statLabel}>Remaining</Text>
            </View>
          </View>

          {/* Task List */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Tasks</Text>
            <Text style={styles.taskCount}>{tasks.length} Tasks</Text>
          </View>

          {tasks.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>No tasks yet.</Text>
              <Text style={styles.emptySubText}>
                Add a new task to get started!
              </Text>
            </View>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
                styles={styles}
                COLORS={COLORS}
              />
            ))
          )}

          {/* Add Task Button */}
          <Pressable
            style={styles.addButton}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.addButtonText}>＋ Add New Task</Text>
          </Pressable>

          <Text style={styles.footerText}>
            Stay focused. Make today count. ✨
          </Text>
        </ScrollView>

        {/* Add Task Modal */}
        <Modal
          visible={modalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <ScrollView
                showsVerticalScrollIndicator={true}
                nestedScrollEnabled={true}
                keyboardShouldPersistTaps="handled"
              >
                <Text style={styles.modalTitle}>Create New Task</Text>

                <Text style={styles.inputLabel}>Task Title</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter task title"
                  placeholderTextColor={COLORS.secondaryText}
                  value={newTitle}
                  onChangeText={setNewTitle}
                />

                <Text style={styles.inputLabel}>Category</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Programming, Personal"
                  placeholderTextColor={COLORS.secondaryText}
                  value={newCategory}
                  onChangeText={setNewCategory}
                />

                <Text style={styles.inputLabel}>Select Date</Text>

                <View style={styles.calendarContainer}>
                  <View style={styles.calendarHeader}>
                    <Pressable onPress={goToPreviousMonth}>
                      <ChevronLeft size={22} color={COLORS.text} />
                    </Pressable>

                    <Text style={styles.calendarMonth}>
                      {calendarMonth.toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                      })}
                    </Text>

                    <Pressable onPress={goToNextMonth}>
                      <ChevronRight size={22} color={COLORS.text} />
                    </Pressable>
                  </View>
                </View>

                <View style={styles.calendarWeek}>
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (day) => (
                      <Text key={day} style={styles.calendarWeekDay}>
                        {day}
                      </Text>
                    ),
                  )}
                </View>

                <View style={styles.calendarGrid}>
                  {getCalendarDays().map((date, index) => {
                    if (!date) {
                      return (
                        <View
                          key={`empty-${index}`}
                          style={styles.calendarDay}
                        />
                      );
                    }

                    const isSelected =
                      date.toDateString() === selectedDate.toDateString();

                    const isToday =
                      date.toDateString() === new Date().toDateString();

                    return (
                      <Pressable
                        key={date.toISOString()}
                        style={[
                          styles.calendarDay,
                          isSelected && styles.selectedCalendarDay,
                        ]}
                        onPress={() => {
                          setSelectedDate(date);

                          setNewDate((previousDate) => {
                            const updatedDate = new Date(date);
                            updatedDate.setHours(
                              previousDate.getHours(),
                              previousDate.getMinutes(),
                            );
                            return updatedDate;
                          });
                        }}
                      >
                        <Text
                          style={[
                            styles.calendarDayText,
                            isSelected && styles.selectedCalendarDayText,
                            isToday &&
                              !isSelected &&
                              styles.todayCalendarDayText,
                          ]}
                        >
                          {date.getDate()}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                <Text style={styles.inputLabel}>Time</Text>

                <View style={styles.digitalClockContainer}>
                  <View style={styles.selectedTimeBox}>
                    <Clock size={22} color={COLORS.primary} />

                    <Text style={styles.selectedTimeText}>
                      {selectedHour}:{selectedMinute} {selectedPeriod}
                    </Text>
                  </View>

                  <View style={styles.timePickerRow}>
                    <View style={styles.timePickerColumn}>
                      <Text style={styles.timePickerLabel}>HOUR</Text>

                      <ScrollView
                        style={styles.timePickerScroll}
                        nestedScrollEnabled={true}
                        showsVerticalScrollIndicator={true}
                      >
                        {Array.from({ length: 12 }, (_, index) => {
                          const hour = String(index + 1).padStart(2, "0");

                          return (
                            <Pressable
                              key={hour}
                              style={[
                                styles.timeOption,
                                selectedHour === hour &&
                                  styles.selectedTimeOption,
                              ]}
                              onPress={() => {
                                setSelectedHour(hour);
                                updateSelectedTime();
                              }}
                            >
                              <Text style={styles.timeOptionText}>{hour}</Text>
                            </Pressable>
                          );
                        })}
                      </ScrollView>
                    </View>

                    <View style={styles.timePickerColumn}>
                      <Text style={styles.timePickerLabel}>MINUTE</Text>

                      <ScrollView
                        style={styles.timePickerScroll}
                        nestedScrollEnabled={true}
                        showsVerticalScrollIndicator={true}
                      >
                        {Array.from({ length: 60 }, (_, index) => {
                          const minute = String(index).padStart(2, "0");

                          return (
                            <Pressable
                              key={minute}
                              style={[
                                styles.timeOption,
                                selectedMinute === minute &&
                                  styles.selectedTimeOption,
                              ]}
                              onPress={() => setSelectedMinute(minute)}
                            >
                              <Text style={styles.timeOptionText}>
                                {minute}
                              </Text>
                            </Pressable>
                          );
                        })}
                      </ScrollView>
                    </View>

                    <View style={styles.periodSelector}>
                      {["AM", "PM"].map((period) => (
                        <Pressable
                          key={period}
                          style={[
                            styles.periodOption,
                            selectedPeriod === period &&
                              styles.selectedPeriodOption,
                          ]}
                          onPress={() => setSelectedPeriod(period)}
                        >
                          <Text
                            style={[
                              styles.periodText,
                              selectedPeriod === period &&
                                styles.selectedPeriodText,
                            ]}
                          >
                            {period}
                          </Text>
                        </Pressable>
                      ))}
                    </View>
                  </View>
                </View>

                <Pressable style={styles.saveButton} onPress={addTask}>
                  <Text style={styles.saveButtonText}>Save Task</Text>
                </Pressable>

                <Pressable
                  style={styles.cancelButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </Pressable>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  digitalClockContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginBottom: 18,
  },

  selectedTimeBox: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    paddingVertical: 15,
    marginBottom: 15,
  },

  selectedTimeText: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: "bold",
  },

  timePickerRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-start",
    gap: 12,
  },

  timePickerColumn: {
    flex: 1,
    alignItems: "center",
  },

  timePickerLabel: {
    color: COLORS.secondaryText,
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 10,
  },

  timePickerScroll: {
    height: 180,
    width: "100%",
    flexGrow: 0,
  },

  timeOption: {
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 10,
    marginBottom: 4,
  },

  selectedTimeOption: {
    backgroundColor: COLORS.primary,
  },

  timeOptionText: {
    color: COLORS.text,
    fontSize: 16,
  },

  periodSelector: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },

  periodOption: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 10,
    backgroundColor: COLORS.background,
  },

  selectedPeriodOption: {
    backgroundColor: COLORS.primary,
  },

  periodText: {
    color: COLORS.secondaryText,
    fontWeight: "bold",
  },

  selectedPeriodText: {
    color: COLORS.text,
  },

  calendarContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginBottom: 18,
  },

  calendarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },

  calendarMonth: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "bold",
  },

  calendarWeek: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 8,
  },

  calendarWeekDay: {
    width: "13%",
    color: COLORS.secondaryText,
    fontSize: 11,
    textAlign: "center",
  },

  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  calendarDay: {
    width: "14.2857%",
    height: 38,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },

  selectedCalendarDay: {
    backgroundColor: COLORS.primary,
  },

  calendarDayText: {
    color: COLORS.text,
    fontSize: 13,
  },

  selectedCalendarDayText: {
    color: COLORS.text,
    fontWeight: "bold",
  },

  todayCalendarDayText: {
    color: COLORS.blue,
    fontWeight: "bold",
  },

  container: {
    padding: 20,
    paddingBottom: 35,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
    marginTop: 10,
  },

  greeting: {
    color: COLORS.secondaryText,
    fontSize: 14,
    marginBottom: 5,
  },

  appTitle: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: "bold",
  },

  subtitle: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: 5,
  },

  profileCircle: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  profileText: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "bold",
  },

  progressCard: {
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18,
  },

  cardHeading: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 18,
  },

  progressInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  progressNumber: {
    color: COLORS.primary,
    fontSize: 32,
    fontWeight: "bold",
  },

  progressDescription: {
    color: COLORS.secondaryText,
    fontSize: 12,
  },

  progressBar: {
    height: 9,
    backgroundColor: COLORS.background,
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 10,
  },

  progressMessage: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: 13,
  },

  statsContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 28,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  statNumber: {
    color: COLORS.text,
    fontSize: 23,
    fontWeight: "bold",
    marginBottom: 5,
  },

  statLabel: {
    color: COLORS.secondaryText,
    fontSize: 11,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "bold",
  },

  taskCount: {
    color: COLORS.secondaryText,
    fontSize: 12,
  },

  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  checkboxButton: {
    marginRight: 12,
    padding: 2,
  },

  checkbox: {
    width: 23,
    height: 23,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: COLORS.secondaryText,
    justifyContent: "center",
    alignItems: "center",
  },

  checkedBox: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  checkmark: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "bold",
  },

  taskContent: {
    flex: 1,
  },

  taskTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
  },

  completedTask: {
    textDecorationLine: "line-through",
    color: COLORS.secondaryText,
  },

  taskCategory: {
    color: COLORS.secondaryText,
    fontSize: 11,
  },

  taskRight: {
    alignItems: "flex-end",
    justifyContent: "center",
    marginLeft: 8,
  },

  taskTime: {
    color: COLORS.blue,
    fontSize: 11,
    marginBottom: 9,
  },

  deleteButton: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },

  addButton: {
    backgroundColor: COLORS.primary,
    padding: 17,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
  },

  addButtonText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "bold",
  },

  emptyCard: {
    backgroundColor: COLORS.card,
    padding: 25,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 15,
  },

  emptyText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "bold",
  },

  emptySubText: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: 7,
  },

  footerText: {
    color: COLORS.secondaryText,
    textAlign: "center",
    fontSize: 12,
    marginTop: 25,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    padding: 20,
  },

  modalContent: {
    backgroundColor: COLORS.card,
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: "90%",
  },

  modalTitle: {
    fontSize: 23,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 22,
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: 14,
    marginBottom: 18,
    fontSize: 14,
    color: COLORS.text,
  },

  saveButton: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  saveButtonText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "bold",
  },

  cancelButton: {
    padding: 14,
    alignItems: "center",
  },

  cancelText: {
    color: COLORS.secondaryText,
    fontWeight: "600",
  },
});
