import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  AlertTriangle,
  Edit3,
} from "lucide-react-native";
import { useTimetableStore } from "@/store/timetableStore";

// Time Slot Component
const TimeSlot = ({ day, time, slot, onEdit }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const isEmpty = !slot || !slot.subject;
  const hasConflict = false; // Simplified for demo

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }],
        marginBottom: 8,
      }}
    >
      <TouchableOpacity
        onPress={() => onEdit(day, time, slot)}
        activeOpacity={0.8}
        style={{ position: "relative" }}
      >
        <LinearGradient
          colors={
            isEmpty
              ? ["rgba(255, 255, 255, 0.05)", "rgba(255, 255, 255, 0.02)"]
              : hasConflict
                ? ["rgba(239, 68, 68, 0.2)", "rgba(239, 68, 68, 0.1)"]
                : ["rgba(59, 130, 246, 0.2)", "rgba(59, 130, 246, 0.1)"]
          }
          style={{
            borderRadius: 12,
            borderWidth: 1,
            borderColor: isEmpty
              ? "rgba(255, 255, 255, 0.1)"
              : hasConflict
                ? "rgba(239, 68, 68, 0.3)"
                : "rgba(59, 130, 246, 0.3)",
            padding: 12,
            minHeight: 80,
          }}
        >
          {isEmpty ? (
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                flex: 1,
              }}
            >
              <Text style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: 12 }}>
                Free Period
              </Text>
            </View>
          ) : (
            <>
              {hasConflict && (
                <View style={{ position: "absolute", top: 8, right: 8 }}>
                  <AlertTriangle size={16} color="#EF4444" />
                </View>
              )}

              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 14,
                  fontWeight: "bold",
                  marginBottom: 4,
                }}
              >
                {slot.subject}
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 2,
                }}
              >
                <User size={12} color="rgba(255, 255, 255, 0.7)" />
                <Text
                  style={{
                    color: "rgba(255, 255, 255, 0.7)",
                    fontSize: 11,
                    marginLeft: 4,
                  }}
                >
                  {slot.faculty}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 2,
                }}
              >
                <MapPin size={12} color="rgba(255, 255, 255, 0.7)" />
                <Text
                  style={{
                    color: "rgba(255, 255, 255, 0.7)",
                    fontSize: 11,
                    marginLeft: 4,
                  }}
                >
                  {slot.room}
                </Text>
              </View>

              <Text style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: 10 }}>
                {slot.group}
              </Text>
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

// Day Column Component
const DayColumn = ({ day, timeSlots, onEditSlot }) => {
  return (
    <View style={{ flex: 1, marginHorizontal: 4 }}>
      <View
        style={{
          backgroundColor: "rgba(139, 92, 246, 0.2)",
          borderRadius: 8,
          paddingVertical: 8,
          marginBottom: 12,
          borderWidth: 1,
          borderColor: "rgba(139, 92, 246, 0.3)",
        }}
      >
        <Text
          style={{
            color: "#8B5CF6",
            fontSize: 12,
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          {day.substring(0, 3).toUpperCase()}
        </Text>
      </View>

      {Object.entries(timeSlots).map(([time, slot]) => (
        <TimeSlot
          key={time}
          day={day}
          time={time}
          slot={slot}
          onEdit={onEditSlot}
        />
      ))}
    </View>
  );
};

// Edit Slot Modal
const EditSlotModal = ({ visible, day, time, slot, onSave, onCancel }) => {
  const [selectedSubject, setSelectedSubject] = useState(slot?.subject || "");
  const [selectedFaculty, setSelectedFaculty] = useState(slot?.faculty || "");
  const [selectedRoom, setSelectedRoom] = useState(slot?.room || "");
  const [selectedGroup, setSelectedGroup] = useState(slot?.group || "");

  const slideAnim = useRef(new Animated.Value(300)).current;
  const { subjects, faculty, rooms, groups } = useTimetableStore();

  useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const handleSave = () => {
    if (
      !selectedSubject ||
      !selectedFaculty ||
      !selectedRoom ||
      !selectedGroup
    ) {
      Alert.alert("Validation Error", "Please fill in all fields");
      return;
    }

    onSave({
      subject: selectedSubject,
      faculty: selectedFaculty,
      room: selectedRoom,
      group: selectedGroup,
    });
  };

  const handleClear = () => {
    onSave(null);
  };

  if (!visible) return null;

  return (
    <Animated.View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        justifyContent: "flex-end",
        transform: [{ translateY: slideAnim }],
      }}
    >
      <LinearGradient
        colors={["#1A1A2E", "#16213E"]}
        style={{
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          padding: 24,
          maxHeight: "70%",
        }}
      >
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 8,
          }}
        >
          Edit {day} - {time}
        </Text>

        <Text
          style={{
            color: "rgba(255, 255, 255, 0.7)",
            fontSize: 14,
            marginBottom: 24,
          }}
        >
          Modify the class schedule for this time slot
        </Text>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Subject Selection */}
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 16,
              fontWeight: "600",
              marginBottom: 12,
            }}
          >
            Subject
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 20 }}
          >
            {subjects.map((subject) => (
              <TouchableOpacity
                key={subject.id}
                onPress={() => setSelectedSubject(subject.name)}
                style={{
                  backgroundColor:
                    selectedSubject === subject.name
                      ? "#3B82F6"
                      : "rgba(255, 255, 255, 0.1)",
                  borderRadius: 8,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  marginRight: 8,
                }}
              >
                <Text style={{ color: "#FFFFFF", fontSize: 12 }}>
                  {subject.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Faculty Selection */}
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 16,
              fontWeight: "600",
              marginBottom: 12,
            }}
          >
            Faculty
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 20 }}
          >
            {faculty.map((member) => (
              <TouchableOpacity
                key={member.id}
                onPress={() => setSelectedFaculty(member.name)}
                style={{
                  backgroundColor:
                    selectedFaculty === member.name
                      ? "#10B981"
                      : "rgba(255, 255, 255, 0.1)",
                  borderRadius: 8,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  marginRight: 8,
                }}
              >
                <Text style={{ color: "#FFFFFF", fontSize: 12 }}>
                  {member.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Room Selection */}
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 16,
              fontWeight: "600",
              marginBottom: 12,
            }}
          >
            Room
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 20 }}
          >
            {rooms.map((room) => (
              <TouchableOpacity
                key={room.id}
                onPress={() => setSelectedRoom(room.name)}
                style={{
                  backgroundColor:
                    selectedRoom === room.name
                      ? "#F59E0B"
                      : "rgba(255, 255, 255, 0.1)",
                  borderRadius: 8,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  marginRight: 8,
                }}
              >
                <Text style={{ color: "#FFFFFF", fontSize: 12 }}>
                  {room.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Group Selection */}
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 16,
              fontWeight: "600",
              marginBottom: 12,
            }}
          >
            Group
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 20 }}
          >
            {groups.map((group) => (
              <TouchableOpacity
                key={group.id}
                onPress={() => setSelectedGroup(group.name)}
                style={{
                  backgroundColor:
                    selectedGroup === group.name
                      ? "#8B5CF6"
                      : "rgba(255, 255, 255, 0.1)",
                  borderRadius: 8,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  marginRight: 8,
                }}
              >
                <Text style={{ color: "#FFFFFF", fontSize: 12 }}>
                  {group.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </ScrollView>

        <View style={{ flexDirection: "row", marginTop: 24 }}>
          <TouchableOpacity
            onPress={onCancel}
            style={{
              flex: 1,
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              borderRadius: 12,
              paddingVertical: 16,
              marginRight: 8,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
              Cancel
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleClear}
            style={{
              flex: 1,
              backgroundColor: "#EF4444",
              borderRadius: 12,
              paddingVertical: 16,
              marginHorizontal: 4,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
              Clear
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleSave}
            style={{
              flex: 1,
              backgroundColor: "#10B981",
              borderRadius: 12,
              paddingVertical: 16,
              marginLeft: 8,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
              Save
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </Animated.View>
  );
};

export default function TimetableScreen() {
  const insets = useSafeAreaInsets();
  const { timetable, updateTimetableSlot } = useTimetableStore();

  const [editModal, setEditModal] = useState({
    visible: false,
    day: "",
    time: "",
    slot: null,
  });

  const timeSlots = ["9:00-10:00", "10:00-11:00", "11:00-12:00"];
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  const handleEditSlot = (day, time, slot) => {
    setEditModal({
      visible: true,
      day,
      time,
      slot,
    });
  };

  const handleSaveSlot = (slotData) => {
    updateTimetableSlot(editModal.day, editModal.time, slotData);
    setEditModal({ visible: false, day: "", time: "", slot: null });
  };

  const handleCancelEdit = () => {
    setEditModal({ visible: false, day: "", time: "", slot: null });
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0A0A0F" }}>
      <StatusBar style="light" />

      {/* Background Gradient */}
      <LinearGradient
        colors={["#0A0A0F", "#1A1A2E", "#16213E"]}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      />

      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 20,
          paddingHorizontal: 24,
          paddingBottom: 20,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 8,
          }}
        >
          <Calendar size={32} color="#3B82F6" style={{ marginRight: 12 }} />
          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: "#FFFFFF",
              textAlign: "center",
            }}
          >
            Timetable
          </Text>
        </View>
        <Text
          style={{
            fontSize: 16,
            color: "rgba(255, 255, 255, 0.7)",
            textAlign: "center",
          }}
        >
          Weekly class schedule
        </Text>
      </View>

      {/* Time Labels */}
      <View
        style={{
          flexDirection: "row",
          paddingHorizontal: 24,
          marginBottom: 16,
        }}
      >
        <View style={{ width: 80 }} />
        {timeSlots.map((time) => (
          <View
            key={time}
            style={{ flex: 1, alignItems: "center", marginHorizontal: 4 }}
          >
            <View
              style={{
                backgroundColor: "rgba(59, 130, 246, 0.2)",
                borderRadius: 8,
                paddingVertical: 6,
                paddingHorizontal: 8,
                borderWidth: 1,
                borderColor: "rgba(59, 130, 246, 0.3)",
              }}
            >
              <Clock
                size={14}
                color="#3B82F6"
                style={{ alignSelf: "center", marginBottom: 2 }}
              />
              <Text
                style={{
                  color: "#3B82F6",
                  fontSize: 10,
                  fontWeight: "600",
                  textAlign: "center",
                }}
              >
                {time}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Timetable Grid */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {days.map((day) => (
          <View key={day} style={{ flexDirection: "row", marginBottom: 16 }}>
            {/* Day Label */}
            <View
              style={{ width: 80, justifyContent: "flex-start", paddingTop: 8 }}
            >
              <LinearGradient
                colors={["rgba(139, 92, 246, 0.2)", "rgba(139, 92, 246, 0.1)"]}
                style={{
                  borderRadius: 8,
                  paddingVertical: 8,
                  paddingHorizontal: 8,
                  borderWidth: 1,
                  borderColor: "rgba(139, 92, 246, 0.3)",
                }}
              >
                <Text
                  style={{
                    color: "#8B5CF6",
                    fontSize: 12,
                    fontWeight: "bold",
                    textAlign: "center",
                  }}
                >
                  {day.substring(0, 3).toUpperCase()}
                </Text>
              </LinearGradient>
            </View>

            {/* Time Slots */}
            <View style={{ flex: 1, flexDirection: "row" }}>
              {timeSlots.map((time) => (
                <View key={time} style={{ flex: 1, marginHorizontal: 4 }}>
                  <TimeSlot
                    day={day}
                    time={time}
                    slot={timetable[day]?.[time]}
                    onEdit={handleEditSlot}
                  />
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Edit Modal */}
      <EditSlotModal
        visible={editModal.visible}
        day={editModal.day}
        time={editModal.time}
        slot={editModal.slot}
        onSave={handleSaveSlot}
        onCancel={handleCancelEdit}
      />
    </View>
  );
}
