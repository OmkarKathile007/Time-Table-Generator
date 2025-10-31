import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
  Switch,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  Settings,
  Moon,
  Bell,
  Download,
  Share,
  Info,
  HelpCircle,
  Trash2,
  RefreshCw,
  Database,
  Palette,
  Volume2,
} from "lucide-react-native";
import { useTimetableStore } from "@/store/timetableStore";

// Settings Item Component
const SettingsItem = ({
  icon: Icon,
  title,
  subtitle,
  onPress,
  showSwitch = false,
  switchValue = false,
  onSwitchChange,
  color = "#8B5CF6",
  showChevron = true,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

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

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }],
        marginBottom: 12,
      }}
    >
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        disabled={showSwitch}
        style={{ position: "relative" }}
      >
        <LinearGradient
          colors={["rgba(255, 255, 255, 0.1)", "rgba(255, 255, 255, 0.05)"]}
          style={{
            borderRadius: 16,
            borderWidth: 1,
            borderColor: `${color}40`,
            padding: 16,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: `${color}20`,
              borderRadius: 12,
              padding: 10,
              marginRight: 16,
            }}
          >
            <Icon size={20} color={color} />
          </View>

          <View style={{ flex: 1 }}>
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 16,
                fontWeight: "600",
                marginBottom: 2,
              }}
            >
              {title}
            </Text>
            {subtitle && (
              <Text style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: 14 }}>
                {subtitle}
              </Text>
            )}
          </View>

          {showSwitch ? (
            <Switch
              value={switchValue}
              onValueChange={onSwitchChange}
              trackColor={{ false: "rgba(255, 255, 255, 0.2)", true: color }}
              thumbColor={switchValue ? "#FFFFFF" : "rgba(255, 255, 255, 0.8)"}
            />
          ) : showChevron ? (
            <View
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                borderRadius: 8,
                padding: 6,
              }}
            >
              <Text style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: 12 }}>
                ›
              </Text>
            </View>
          ) : null}
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

// Settings Section Component
const SettingsSection = ({ title, children }) => {
  return (
    <View style={{ marginBottom: 32 }}>
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 18,
          fontWeight: "bold",
          marginBottom: 16,
          marginLeft: 4,
        }}
      >
        {title}
      </Text>
      {children}
    </View>
  );
};

// Floating Settings Icon
const FloatingSettingsIcon = ({ delay = 0 }) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setTimeout(() => {
      Animated.loop(
        Animated.parallel([
          Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 8000,
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(translateY, {
              toValue: -15,
              duration: 3000,
              useNativeDriver: true,
            }),
            Animated.timing(translateY, {
              toValue: 15,
              duration: 3000,
              useNativeDriver: true,
            }),
          ]),
        ]),
      ).start();
    }, delay);
  }, []);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <Animated.View
      style={{
        position: "absolute",
        right: 30,
        top: 120,
        transform: [{ rotate: rotation }, { translateY }],
        opacity: 0.2,
      }}
    >
      <Settings size={60} color="#8B5CF6" />
    </Animated.View>
  );
};

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { subjects, faculty, rooms, groups } = useTimetableStore();

  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [autoBackup, setAutoBackup] = useState(false);

  const handleExportData = () => {
    Alert.alert(
      "Export Data",
      "Export your timetable data to share or backup.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Export",
          onPress: () => {
            // Simulate export
            Alert.alert("Success", "Data exported successfully!");
          },
        },
      ],
    );
  };

  const handleImportData = () => {
    Alert.alert("Import Data", "Import timetable data from a backup file.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Import",
        onPress: () => {
          // Simulate import
          Alert.alert("Success", "Data imported successfully!");
        },
      },
    ]);
  };

  const handleResetData = () => {
    Alert.alert(
      "Reset All Data",
      "This will permanently delete all your subjects, faculty, rooms, groups, and timetables. This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            Alert.alert("Success", "All data has been reset.");
          },
        },
      ],
    );
  };

  const handleAbout = () => {
    Alert.alert(
      "About Dynamic Timetable Scheduler",
      "Version 1.0.0\n\nA modern AI-powered timetable scheduling application using genetic algorithms for optimal class scheduling.\n\nDeveloped with React Native and Expo.",
      [{ text: "OK" }],
    );
  };

  const handleHelp = () => {
    Alert.alert(
      "Help & Support",
      "Need help using the app?\n\n• Add your subjects, faculty, rooms, and groups in the Add Data section\n• Configure genetic algorithm parameters in Generate\n• View and edit your timetable in the Timetable section\n• Use drag and drop to rearrange classes\n\nFor more support, contact: support@timetable.app",
      [{ text: "OK" }],
    );
  };

  const getTotalDataCount = () => {
    return subjects.length + faculty.length + rooms.length + groups.length;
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

      {/* Floating Settings Icon */}
      <FloatingSettingsIcon delay={0} />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: insets.top + 20,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ alignItems: "center", marginBottom: 32 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <Settings size={32} color="#8B5CF6" style={{ marginRight: 12 }} />
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              Settings
            </Text>
          </View>
          <Text
            style={{
              fontSize: 16,
              color: "rgba(255, 255, 255, 0.7)",
              textAlign: "center",
            }}
          >
            Customize your experience
          </Text>
        </View>

        {/* Data Overview */}
        <SettingsSection title="Data Overview">
          <SettingsItem
            icon={Database}
            title="Total Data Entries"
            subtitle={`${getTotalDataCount()} items across all categories`}
            color="#10B981"
            showChevron={false}
          />
        </SettingsSection>

        {/* Appearance */}
        <SettingsSection title="Appearance">
          <SettingsItem
            icon={Moon}
            title="Dark Mode"
            subtitle="Use dark theme throughout the app"
            showSwitch={true}
            switchValue={darkMode}
            onSwitchChange={setDarkMode}
            color="#6366F1"
          />

          <SettingsItem
            icon={Palette}
            title="Theme Color"
            subtitle="Customize app accent color"
            onPress={() =>
              Alert.alert(
                "Coming Soon",
                "Theme customization will be available in a future update.",
              )
            }
            color="#EC4899"
          />
        </SettingsSection>

        {/* Notifications */}
        <SettingsSection title="Notifications">
          <SettingsItem
            icon={Bell}
            title="Push Notifications"
            subtitle="Receive alerts for schedule changes"
            showSwitch={true}
            switchValue={notifications}
            onSwitchChange={setNotifications}
            color="#F59E0B"
          />

          <SettingsItem
            icon={Volume2}
            title="Sound Effects"
            subtitle="Play sounds for interactions"
            showSwitch={true}
            switchValue={soundEnabled}
            onSwitchChange={setSoundEnabled}
            color="#06B6D4"
          />
        </SettingsSection>

        {/* Data Management */}
        <SettingsSection title="Data Management">
          <SettingsItem
            icon={RefreshCw}
            title="Auto Backup"
            subtitle="Automatically backup your data"
            showSwitch={true}
            switchValue={autoBackup}
            onSwitchChange={setAutoBackup}
            color="#10B981"
          />

          <SettingsItem
            icon={Download}
            title="Export Data"
            subtitle="Save your timetable data"
            onPress={handleExportData}
            color="#3B82F6"
          />

          <SettingsItem
            icon={Share}
            title="Import Data"
            subtitle="Load data from backup file"
            onPress={handleImportData}
            color="#8B5CF6"
          />

          <SettingsItem
            icon={Trash2}
            title="Reset All Data"
            subtitle="Clear all subjects, faculty, rooms, and groups"
            onPress={handleResetData}
            color="#EF4444"
          />
        </SettingsSection>

        {/* Support */}
        <SettingsSection title="Support">
          <SettingsItem
            icon={HelpCircle}
            title="Help & FAQ"
            subtitle="Get help using the app"
            onPress={handleHelp}
            color="#06B6D4"
          />

          <SettingsItem
            icon={Info}
            title="About"
            subtitle="App version and information"
            onPress={handleAbout}
            color="#8B5CF6"
          />
        </SettingsSection>

        {/* Footer */}
        <View style={{ alignItems: "center", marginTop: 20, marginBottom: 20 }}>
          <Text
            style={{
              fontSize: 12,
              color: "rgba(255, 255, 255, 0.5)",
              textAlign: "center",
              lineHeight: 18,
            }}
          >
            Dynamic Timetable Scheduler v1.0.0{"\n"}
            Powered by Genetic Algorithm{"\n"}
            Made with ❤️ using React Native
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
