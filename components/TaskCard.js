import { Trash2 } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

export default function TaskCard({
  task,
  toggleTask,
  deleteTask,
  styles,
  COLORS,
}) {
  return (
    <View style={styles.taskCard}>
      <Pressable
        style={styles.checkboxButton}
        onPress={() => toggleTask(task.id)}
      >
        <View style={[styles.checkbox, task.completed && styles.checkedBox]}>
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </Pressable>

      <View style={styles.taskContent}>
        <Text
          style={[styles.taskTitle, task.completed && styles.completedTask]}
        >
          {task.title}
        </Text>

        <Text style={styles.taskCategory}>{task.category}</Text>

        <Text style={styles.taskCategory}>{task.date || "No date"}</Text>
      </View>

      <View style={styles.taskRight}>
        <Text style={styles.taskTime}>{task.time}</Text>

        <Pressable
          style={styles.deleteButton}
          onPress={() => deleteTask(task.id)}
          hitSlop={8}
        >
          <Trash2 size={19} color={COLORS.danger} strokeWidth={2} />
        </Pressable>
      </View>
    </View>
  );
}
