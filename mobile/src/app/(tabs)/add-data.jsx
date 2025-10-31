import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Animated,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  Book,
  Users,
  MapPin,
  GraduationCap,
  Plus,
  Edit3,
  Trash2,
  Save,
  X,
} from "lucide-react-native";
import { useTimetableStore } from "@/store/timetableStore";

// Data Type Selector Component
const DataTypeSelector = ({ selectedType, onSelect }) => {
  const dataTypes = [
    { key: "subjects", label: "Subjects", icon: Book, color: "#10B981" },
    { key: "faculty", label: "Faculty", icon: Users, color: "#3B82F6" },
    { key: "rooms", label: "Rooms", icon: MapPin, color: "#F59E0B" },
    { key: "groups", label: "Groups", icon: GraduationCap, color: "#8B5CF6" },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ flexGrow: 0, marginBottom: 24 }}
      contentContainerStyle={{ paddingHorizontal: 24 }}
    >
      {dataTypes.map((type, index) => {
        const Icon = type.icon;
        const isSelected = selectedType === type.key;

        return (
          <TouchableOpacity
            key={type.key}
            onPress={() => onSelect(type.key)}
            style={{ marginRight: 16 }}
          >
            <LinearGradient
              colors={
                isSelected
                  ? [type.color, `${type.color}80`]
                  : ["rgba(255, 255, 255, 0.1)", "rgba(255, 255, 255, 0.05)"]
              }
              style={{
                paddingVertical: 12,
                paddingHorizontal: 20,
                borderRadius: 20,
                borderWidth: 1,
                borderColor: isSelected
                  ? type.color
                  : "rgba(255, 255, 255, 0.2)",
                minWidth: 100,
                alignItems: "center",
              }}
            >
              <Icon size={24} color={isSelected ? "#FFFFFF" : type.color} />
              <Text
                style={{
                  color: isSelected ? "#FFFFFF" : type.color,
                  fontSize: 12,
                  fontWeight: "600",
                  marginTop: 4,
                }}
              >
                {type.label}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

// Form Input Component
const FormInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
}) => {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 14,
          fontWeight: "600",
          marginBottom: 8,
        }}
      >
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="rgba(255, 255, 255, 0.5)"
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          borderWidth: 1,
          borderColor: "rgba(139, 92, 246, 0.3)",
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: 12,
          color: "#FFFFFF",
          fontSize: 16,
          minHeight: multiline ? 80 : 48,
          textAlignVertical: multiline ? "top" : "center",
        }}
      />
    </View>
  );
};

// Data Item Component
const DataItem = ({ item, type, onEdit, onDelete }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const getItemDisplay = () => {
    switch (type) {
      case "subjects":
        return {
          title: item.name,
          subtitle: `${item.code} • ${item.credits} credits`,
          color: "#10B981",
        };
      case "faculty":
        return {
          title: item.name,
          subtitle: `${item.department} • ${item.email}`,
          color: "#3B82F6",
        };
      case "rooms":
        return {
          title: item.name,
          subtitle: `${item.type} • Capacity: ${item.capacity}`,
          color: "#F59E0B",
        };
      case "groups":
        return {
          title: item.name,
          subtitle: `${item.year} • ${item.students} students`,
          color: "#8B5CF6",
        };
      default:
        return { title: "", subtitle: "", color: "#8B5CF6" };
    }
  };

  const { title, subtitle, color } = getItemDisplay();

  return (
    <Animated.View style={{ opacity: fadeAnim, marginBottom: 12 }}>
      <LinearGradient
        colors={["rgba(255, 255, 255, 0.1)", "rgba(255, 255, 255, 0.05)"]}
        style={{
          borderRadius: 16,
          borderWidth: 1,
          borderColor: `${color}40`,
          padding: 16,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <View style={{ flex: 1 }}>
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 16,
                fontWeight: "600",
                marginBottom: 4,
              }}
            >
              {title}
            </Text>
            <Text style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: 14 }}>
              {subtitle}
            </Text>
          </View>
          <View style={{ flexDirection: "row", marginLeft: 12 }}>
            <TouchableOpacity
              onPress={() => onEdit(item)}
              style={{
                backgroundColor: `${color}20`,
                borderRadius: 8,
                padding: 8,
                marginRight: 8,
              }}
            >
              <Edit3 size={16} color={color} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onDelete(item.id)}
              style={{
                backgroundColor: "rgba(239, 68, 68, 0.2)",
                borderRadius: 8,
                padding: 8,
              }}
            >
              <Trash2 size={16} color="#EF4444" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
};

// Add/Edit Form Component
const AddEditForm = ({ type, item, onSave, onCancel }) => {
  const [formData, setFormData] = useState(item || {});
  const slideAnim = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: 0,
      tension: 50,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSave = () => {
    // Basic validation
    const requiredFields = getRequiredFields();
    const missingFields = requiredFields.filter((field) => !formData[field]);

    if (missingFields.length > 0) {
      Alert.alert(
        "Validation Error",
        `Please fill in: ${missingFields.join(", ")}`,
      );
      return;
    }

    onSave(formData);
  };

  const getRequiredFields = () => {
    switch (type) {
      case "subjects":
        return ["name", "code", "credits"];
      case "faculty":
        return ["name", "department", "email"];
      case "rooms":
        return ["name", "capacity", "type"];
      case "groups":
        return ["name", "year", "students"];
      default:
        return [];
    }
  };

  const renderFormFields = () => {
    switch (type) {
      case "subjects":
        return (
          <>
            <FormInput
              label="Subject Name"
              value={formData.name || ""}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
              placeholder="e.g., Mathematics"
            />
            <FormInput
              label="Subject Code"
              value={formData.code || ""}
              onChangeText={(text) => setFormData({ ...formData, code: text })}
              placeholder="e.g., MATH101"
            />
            <FormInput
              label="Credits"
              value={formData.credits?.toString() || ""}
              onChangeText={(text) =>
                setFormData({ ...formData, credits: parseInt(text) || 0 })
              }
              placeholder="e.g., 3"
            />
          </>
        );
      case "faculty":
        return (
          <>
            <FormInput
              label="Faculty Name"
              value={formData.name || ""}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
              placeholder="e.g., Dr. Smith"
            />
            <FormInput
              label="Department"
              value={formData.department || ""}
              onChangeText={(text) =>
                setFormData({ ...formData, department: text })
              }
              placeholder="e.g., Mathematics"
            />
            <FormInput
              label="Email"
              value={formData.email || ""}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
              placeholder="e.g., smith@university.edu"
            />
          </>
        );
      case "rooms":
        return (
          <>
            <FormInput
              label="Room Name"
              value={formData.name || ""}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
              placeholder="e.g., Room A101"
            />
            <FormInput
              label="Capacity"
              value={formData.capacity?.toString() || ""}
              onChangeText={(text) =>
                setFormData({ ...formData, capacity: parseInt(text) || 0 })
              }
              placeholder="e.g., 50"
            />
            <FormInput
              label="Room Type"
              value={formData.type || ""}
              onChangeText={(text) => setFormData({ ...formData, type: text })}
              placeholder="e.g., Lecture Hall"
            />
          </>
        );
      case "groups":
        return (
          <>
            <FormInput
              label="Group Name"
              value={formData.name || ""}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
              placeholder="e.g., Group A"
            />
            <FormInput
              label="Year"
              value={formData.year || ""}
              onChangeText={(text) => setFormData({ ...formData, year: text })}
              placeholder="e.g., 1st Year"
            />
            <FormInput
              label="Number of Students"
              value={formData.students?.toString() || ""}
              onChangeText={(text) =>
                setFormData({ ...formData, students: parseInt(text) || 0 })
              }
              placeholder="e.g., 45"
            />
          </>
        );
      default:
        return null;
    }
  };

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
          maxHeight: "80%",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 20, fontWeight: "bold" }}>
            {item ? "Edit" : "Add"}{" "}
            {type.charAt(0).toUpperCase() + type.slice(1, -1)}
          </Text>
          <TouchableOpacity onPress={onCancel}>
            <X size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {renderFormFields()}
        </ScrollView>

        <View style={{ flexDirection: "row", marginTop: 24 }}>
          <TouchableOpacity
            onPress={onCancel}
            style={{
              flex: 1,
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              borderRadius: 12,
              paddingVertical: 16,
              marginRight: 12,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleSave}
            style={{
              flex: 1,
              backgroundColor: "#8B5CF6",
              borderRadius: 12,
              paddingVertical: 16,
              marginLeft: 12,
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

export default function AddDataScreen() {
  const insets = useSafeAreaInsets();
  const {
    selectedDataType,
    setSelectedDataType,
    subjects,
    faculty,
    rooms,
    groups,
    addSubject,
    updateSubject,
    deleteSubject,
    addFaculty,
    updateFaculty,
    deleteFaculty,
    addRoom,
    updateRoom,
    deleteRoom,
    addGroup,
    updateGroup,
    deleteGroup,
  } = useTimetableStore();

  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const getCurrentData = () => {
    switch (selectedDataType) {
      case "subjects":
        return subjects;
      case "faculty":
        return faculty;
      case "rooms":
        return rooms;
      case "groups":
        return groups;
      default:
        return [];
    }
  };

  const handleAdd = () => {
    setEditingItem(null);
    setShowForm(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this item?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            switch (selectedDataType) {
              case "subjects":
                deleteSubject(id);
                break;
              case "faculty":
                deleteFaculty(id);
                break;
              case "rooms":
                deleteRoom(id);
                break;
              case "groups":
                deleteGroup(id);
                break;
            }
          },
        },
      ],
    );
  };

  const handleSave = (formData) => {
    if (editingItem) {
      // Update existing item
      switch (selectedDataType) {
        case "subjects":
          updateSubject(editingItem.id, formData);
          break;
        case "faculty":
          updateFaculty(editingItem.id, formData);
          break;
        case "rooms":
          updateRoom(editingItem.id, formData);
          break;
        case "groups":
          updateGroup(editingItem.id, formData);
          break;
      }
    } else {
      // Add new item
      switch (selectedDataType) {
        case "subjects":
          addSubject(formData);
          break;
        case "faculty":
          addFaculty(formData);
          break;
        case "rooms":
          addRoom(formData);
          break;
        case "groups":
          addGroup(formData);
          break;
      }
    }
    setShowForm(false);
    setEditingItem(null);
  };

  const currentData = getCurrentData();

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
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#FFFFFF",
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          Add Data
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: "rgba(255, 255, 255, 0.7)",
            textAlign: "center",
          }}
        >
          Manage your academic data
        </Text>
      </View>

      {/* Data Type Selector */}
      <DataTypeSelector
        selectedType={selectedDataType}
        onSelect={setSelectedDataType}
      />

      {/* Content */}
      <View
        style={{
          flex: 1,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 100,
        }}
      >
        {/* Add Button */}
        <TouchableOpacity
          onPress={handleAdd}
          style={{
            backgroundColor: "#8B5CF6",
            borderRadius: 16,
            paddingVertical: 16,
            paddingHorizontal: 24,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
          }}
        >
          <Plus size={24} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>
            Add{" "}
            {selectedDataType.charAt(0).toUpperCase() +
              selectedDataType.slice(1, -1)}
          </Text>
        </TouchableOpacity>

        {/* Data List */}
        <ScrollView showsVerticalScrollIndicator={false}>
          {currentData.length > 0 ? (
            currentData.map((item) => (
              <DataItem
                key={item.id}
                item={item}
                type={selectedDataType}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <View style={{ alignItems: "center", marginTop: 40 }}>
              <Text style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: 16 }}>
                No {selectedDataType} added yet
              </Text>
              <Text
                style={{
                  color: "rgba(255, 255, 255, 0.3)",
                  fontSize: 14,
                  marginTop: 8,
                }}
              >
                Tap the button above to add your first entry
              </Text>
            </View>
          )}
        </ScrollView>
      </View>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <AddEditForm
          type={selectedDataType}
          item={editingItem}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingItem(null);
          }}
        />
      )}
    </View>
  );
}
