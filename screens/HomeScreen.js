import { Pressable, ScrollView, Text, View } from "react-native";
import TaskCard from "../components/TaskCard";

export default function HomeScreen({
  tasks,
  viewDate,
  setViewDate,
  completedCount,
  progress,
  COLORS,
  styles,
  toggleTask,
  deleteTask,
  openEditTask,
  setModalVisible,
  onOpenSettings,
}) {
  return (
    <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good Morning 👋</Text>
          <Text style={styles.appTitle}>DayFlow</Text>
          <Text style={styles.subtitle}>
            Plan your day, achieve your goals.
          </Text>
        </View>

        <Pressable
          onPress={onOpenSettings}
          style={{
            width: 45,
            height: 45,
            borderRadius: 23,
            backgroundColor: COLORS.card,
            justifyContent: "center",
            alignItems: "center",
            borderWidth: 1,
            borderColor: COLORS.border,
          }}
        >
          <Text style={{ fontSize: 23 }}>⚙️</Text>
        </Pressable>
      </View>

      {/* Date Navigation */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: COLORS.card,
          padding: 14,
          borderRadius: 16,
          marginVertical: 20,
        }}
      >
        <Pressable
          onPress={() =>
            setViewDate(
              new Date(
                viewDate.getFullYear(),
                viewDate.getMonth(),
                viewDate.getDate() - 1,
              ),
            )
          }
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            backgroundColor: COLORS.primary,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ color: COLORS.text, fontSize: 30 }}>‹</Text>
        </Pressable>

        <View style={{ alignItems: "center" }}>
          <Text style={{ color: COLORS.secondaryText, fontSize: 12 }}>
            SELECTED DATE
          </Text>

          <Text
            style={{
              color: COLORS.text,
              fontSize: 16,
              fontWeight: "bold",
              marginTop: 5,
            }}
          >
            {viewDate.toDateString()}
          </Text>
        </View>

        <Pressable
          onPress={() =>
            setViewDate(
              new Date(
                viewDate.getFullYear(),
                viewDate.getMonth(),
                viewDate.getDate() + 1,
              ),
            )
          }
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            backgroundColor: COLORS.primary,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ color: COLORS.text, fontSize: 30 }}>›</Text>
        </Pressable>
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
        <Text style={styles.sectionTitle}>
          {viewDate.toDateString() === new Date().toDateString()
            ? "Today's Tasks"
            : "Tasks for Selected Date"}
        </Text>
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
            openEditTask={openEditTask}
            styles={styles}
            COLORS={COLORS}
          />
        ))
      )}

      {/* Add Task Button */}
      <Pressable style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>＋ Add New Task</Text>
      </Pressable>

      <Text style={styles.footerText}>Stay focused. Make today count. ✨</Text>
    </ScrollView>
  );
}
