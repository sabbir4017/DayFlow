import { StyleSheet } from "react-native";
import COLORS from "../constants/colors";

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

export default styles;
