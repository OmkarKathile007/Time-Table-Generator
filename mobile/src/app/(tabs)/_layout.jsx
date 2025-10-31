import { Tabs } from "expo-router";
import { Home, Plus, Zap, Calendar, Settings } from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "rgba(15, 15, 23, 0.95)",
          borderTopWidth: 1,
          borderTopColor: "rgba(139, 92, 246, 0.3)",
          paddingTop: 8,
          paddingBottom: 8,
          height: 80,
          position: "absolute",
          borderRadius: 25,
          marginHorizontal: 20,
          marginBottom: 20,
          shadowColor: "#8B5CF6",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 15,
          elevation: 8,
        },
        tabBarActiveTintColor: "#8B5CF6",
        tabBarInactiveTintColor: "rgba(139, 92, 246, 0.5)",
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginTop: 4,
        },
        tabBarIconStyle: {
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Home color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="add-data"
        options={{
          title: "Add Data",
          tabBarIcon: ({ color, size }) => <Plus color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="generate"
        options={{
          title: "Generate",
          tabBarIcon: ({ color, size }) => <Zap color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="timetable"
        options={{
          title: "Timetable",
          tabBarIcon: ({ color, size }) => <Calendar color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => <Settings color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}
