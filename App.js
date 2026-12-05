import { useEffect, useState } from "react";
import { Alert, SafeAreaView, StatusBar } from "react-native";
import AddTaskModal from "./components/AddTaskModal";
import HomeScreen from "./screens/HomeScreen";

import COLORS from "./constants/colors";
import {
  addTaskToDatabase,
  deleteTaskFromDatabase,
  initializeDatabase,
  updateTaskStatus,
} from "./services/database";

import styles from "./styles/styles";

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

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [modalVisible, setModalVisible] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("");

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [calendarMonth, setCalendarMonth] = useState(new Date());

  const [selectedHour, setSelectedHour] = useState("09");
  const [selectedMinute, setSelectedMinute] = useState("00");
  const [selectedPeriod, setSelectedPeriod] = useState("AM");

  useEffect(() => {
    const loadTasks = async () => {
      const savedTasks = await initializeDatabase(initialTasks);

      if (savedTasks !== null) {
        setTasks(savedTasks);
      }
    };

    loadTasks();
  }, []);

  const completedCount = tasks.filter((task) => task.completed).length;

  const progress =
    tasks.length === 0 ? 0 : (completedCount / tasks.length) * 100;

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

      await updateTaskStatus(id, updatedStatus);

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
            await deleteTaskFromDatabase(id);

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
      const newTask = {
        id: Date.now().toString(),
        title: newTitle.trim(),
        category: newCategory.trim() || "General",
        date: selectedDate.toISOString().split("T")[0],
        time: `${selectedHour}:${selectedMinute} ${selectedPeriod}`,
        completed: false,
      };

      await addTaskToDatabase(newTask);

      setTasks((previousTasks) => [...previousTasks, newTask]);

      setNewTitle("");
      setNewCategory("");
      setModalVisible(false);

      console.log("Task saved successfully!");
    } catch (error) {
      console.error("Task save error:", error);
      Alert.alert("Error", "Could not save task.");
    }
  };

  return (
    <>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar
          barStyle="light-content"
          backgroundColor={COLORS.background}
        />

        {/* Header */}
        <HomeScreen
          tasks={tasks}
          completedCount={completedCount}
          progress={progress}
          COLORS={COLORS}
          styles={styles}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
          setModalVisible={setModalVisible}
        />

        {/* Add Task Modal */}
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
        />
      </SafeAreaView>
    </>
  );
}
