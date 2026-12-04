import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { ChevronLeft, ChevronRight, Clock } from "lucide-react-native";

export default function AddTaskModal({
  selectedDate,
  setSelectedDate,
  calendarMonth,
  goToPreviousMonth,
  goToNextMonth,
  getCalendarDays,
  setNewDate,
  selectedHour,
  setSelectedHour,
  selectedMinute,
  setSelectedMinute,
  selectedPeriod,
  setSelectedPeriod,
  modalVisible,
  setModalVisible,
  newTitle,
  setNewTitle,
  newCategory,
  setNewCategory,
  COLORS,
  styles,
  addTask,
}) {
  return (
    <Modal
      visible={modalVisible}
      transparent
      animationType="slide"
      onRequestClose={() => setModalVisible(false)}
    >
      {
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
                      <View key={`empty-${index}`} style={styles.calendarDay} />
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
                          isToday && !isSelected && styles.todayCalendarDayText,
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
                            onPress={() => setSelectedHour(hour)}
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
                            <Text style={styles.timeOptionText}>{minute}</Text>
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
      }
    </Modal>
  );
}
