import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Plus, Zap, Calendar, Settings, Clock } from "lucide-react-native";
import { router } from "expo-router";

const { width, height } = Dimensions.get("window");

// Animated Glowing Button Component
const GlowingButton = ({
  title,
  icon: Icon,
  onPress,
  delay = 0,
  gradient = ["#8B5CF6", "#A855F7"],
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Staggered entrance animation
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Continuous glow animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }],
        marginVertical: 12,
      }}
    >
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        style={{
          position: "relative",
        }}
      >
        {/* Glow Effect */}
        <Animated.View
          style={{
            position: "absolute",
            top: -4,
            left: -4,
            right: -4,
            bottom: -4,
            borderRadius: 28,
            opacity: glowOpacity,
          }}
        >
          <LinearGradient
            colors={[...gradient, "transparent"]}
            style={{
              flex: 1,
              borderRadius: 28,
            }}
          />
        </Animated.View>

        {/* Main Button */}
        <LinearGradient
          colors={["rgba(139, 92, 246, 0.2)", "rgba(168, 85, 247, 0.1)"]}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: 20,
            paddingHorizontal: 24,
            borderRadius: 24,
            borderWidth: 1,
            borderColor: "rgba(139, 92, 246, 0.3)",
            backgroundColor: "rgba(15, 15, 23, 0.8)",
            minHeight: 80,
          }}
        >
          <Icon size={28} color="#8B5CF6" style={{ marginRight: 16 }} />
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 18,
              fontWeight: "600",
              textAlign: "center",
              flex: 1,
            }}
          >
            {title}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

// Floating Particles Background
const FloatingParticle = ({ delay = 0 }) => {
  const translateY = useRef(new Animated.Value(height)).current;
  const translateX = useRef(new Animated.Value(Math.random() * width)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = () => {
      translateY.setValue(height);
      translateX.setValue(Math.random() * width);

      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -100,
          duration: 8000 + Math.random() * 4000,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 0.6,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ]),
      ]).start(() => animate());
    };

    setTimeout(animate, delay);
  }, []);

  return (
    <Animated.View
      style={{
        position: "absolute",
        width: 4,
        height: 4,
        backgroundColor: "#8B5CF6",
        borderRadius: 2,
        transform: [{ translateX }, { translateY }],
        opacity,
      }}
    />
  );
};

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const titleAnim = useRef(new Animated.Value(0)).current;
  const subtitleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Title animation
    Animated.sequence([
      Animated.timing(titleAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(subtitleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleNavigation = (route) => {
    router.push(`/(tabs)/${route}`);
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

      {/* Floating Particles */}
      {Array.from({ length: 15 }).map((_, index) => (
        <FloatingParticle key={index} delay={index * 500} />
      ))}

      {/* Main Content */}
      <View
        style={{
          flex: 1,
          paddingTop: insets.top + 20,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 100, // Extra space for tab bar
        }}
      >
        {/* Header Section */}
        <View style={{ alignItems: "center", marginBottom: 40 }}>
          <Animated.View
            style={{
              opacity: titleAnim,
              transform: [
                {
                  translateY: titleAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [30, 0],
                  }),
                },
              ],
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <Clock size={32} color="#8B5CF6" style={{ marginRight: 12 }} />
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "bold",
                  color: "#FFFFFF",
                  textAlign: "center",
                }}
              >
                Dynamic Timetable
              </Text>
            </View>
          </Animated.View>

          <Animated.View
            style={{
              opacity: subtitleAnim,
              transform: [
                {
                  translateY: subtitleAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  }),
                },
              ],
            }}
          >
            <Text
              style={{
                fontSize: 16,
                color: "rgba(255, 255, 255, 0.7)",
                textAlign: "center",
                marginBottom: 8,
              }}
            >
              AI-Powered Scheduling System
            </Text>
            <View
              style={{
                height: 2,
                width: 60,
                backgroundColor: "#8B5CF6",
                borderRadius: 1,
                alignSelf: "center",
              }}
            />
          </Animated.View>
        </View>

        {/* Action Buttons */}
        <View style={{ flex: 1, justifyContent: "center" }}>
          <GlowingButton
            title="Add Data"
            icon={Plus}
            onPress={() => handleNavigation("add-data")}
            delay={200}
            gradient={["#10B981", "#059669"]}
          />

          <GlowingButton
            title="Generate Timetable"
            icon={Zap}
            onPress={() => handleNavigation("generate")}
            delay={400}
            gradient={["#F59E0B", "#D97706"]}
          />

          <GlowingButton
            title="View Timetable"
            icon={Calendar}
            onPress={() => handleNavigation("timetable")}
            delay={600}
            gradient={["#3B82F6", "#2563EB"]}
          />

          <GlowingButton
            title="Settings"
            icon={Settings}
            onPress={() => handleNavigation("settings")}
            delay={800}
            gradient={["#8B5CF6", "#7C3AED"]}
          />
        </View>

        {/* Footer */}
        <Animated.View
          style={{
            opacity: subtitleAnim,
            alignItems: "center",
            marginTop: 20,
          }}
        >
          <Text
            style={{
              fontSize: 12,
              color: "rgba(255, 255, 255, 0.5)",
              textAlign: "center",
            }}
          >
            Powered by Genetic Algorithm
          </Text>
        </Animated.View>
      </View>
    </View>
  );
}
