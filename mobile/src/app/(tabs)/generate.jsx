import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import {
  Zap,
  Play,
  Calendar,
  Settings,
  TrendingUp,
  Activity,
  Target,
  Cpu,
  Users,
} from "lucide-react-native";
import { useTimetableStore } from "@/store/timetableStore";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

// Parameter Slider Component
const ParameterSlider = ({
  label,
  value,
  min,
  max,
  step,
  onChange,
  unit = "",
  icon: Icon,
  color = "#8B5CF6",
}) => {
  const [localValue, setLocalValue] = useState(value);
  const sliderWidth = width - 80;
  const thumbPosition = ((localValue - min) / (max - min)) * sliderWidth;

  const handleSliderChange = (gestureState) => {
    const newValue = Math.round(
      ((gestureState.moveX - 40) / sliderWidth) * (max - min) + min,
    );
    const clampedValue = Math.max(min, Math.min(max, newValue));
    setLocalValue(clampedValue);
    onChange(clampedValue);
  };

  return (
    <View style={{ marginBottom: 24 }}>
      <View
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}
      >
        <Icon size={20} color={color} style={{ marginRight: 8 }} />
        <Text
          style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600", flex: 1 }}
        >
          {label}
        </Text>
        <Text style={{ color: color, fontSize: 16, fontWeight: "bold" }}>
          {localValue}
          {unit}
        </Text>
      </View>

      <View style={{ position: "relative" }}>
        {/* Track */}
        <View
          style={{
            height: 6,
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            borderRadius: 3,
            marginHorizontal: 20,
          }}
        />

        {/* Progress */}
        <View
          style={{
            position: "absolute",
            height: 6,
            backgroundColor: color,
            borderRadius: 3,
            marginHorizontal: 20,
            width: thumbPosition,
          }}
        />

        {/* Thumb */}
        <TouchableOpacity
          style={{
            position: "absolute",
            left: thumbPosition + 20 - 12,
            top: -6,
            width: 24,
            height: 24,
            backgroundColor: color,
            borderRadius: 12,
            borderWidth: 3,
            borderColor: "#FFFFFF",
            shadowColor: color,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.5,
            shadowRadius: 4,
            elevation: 5,
          }}
          onPanResponderMove={(evt, gestureState) =>
            handleSliderChange(gestureState)
          }
        />
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 8,
          marginHorizontal: 20,
        }}
      >
        <Text style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: 12 }}>
          {min}
          {unit}
        </Text>
        <Text style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: 12 }}>
          {max}
          {unit}
        </Text>
      </View>
    </View>
  );
};

// Progress Ring Component
const ProgressRing = ({
  progress,
  size = 120,
  strokeWidth = 8,
  color = "#8B5CF6",
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = `${circumference} ${circumference}`;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: progress,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  return (
    <View
      style={{
        width: size,
        height: size,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: strokeWidth,
          borderColor: "rgba(255, 255, 255, 0.1)",
        }}
      />
      <Animated.View
        style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: strokeWidth,
          borderColor: color,
          borderTopColor: "transparent",
          borderRightColor: "transparent",
          transform: [
            {
              rotate: animatedValue.interpolate({
                inputRange: [0, 100],
                outputRange: ["0deg", "360deg"],
              }),
            },
          ],
        }}
      />
      <Text style={{ color: "#FFFFFF", fontSize: 24, fontWeight: "bold" }}>
        {Math.round(progress)}%
      </Text>
    </View>
  );
};

// Generation Stats Component
const GenerationStats = ({ generation, fitness, isGenerating }) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isGenerating) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isGenerating]);

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-around",
        marginVertical: 24,
      }}
    >
      <Animated.View
        style={{
          alignItems: "center",
          transform: [{ scale: isGenerating ? pulseAnim : 1 }],
        }}
      >
        <LinearGradient
          colors={["rgba(59, 130, 246, 0.2)", "rgba(59, 130, 246, 0.1)"]}
          style={{
            paddingVertical: 16,
            paddingHorizontal: 20,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: "rgba(59, 130, 246, 0.3)",
            alignItems: "center",
            minWidth: 100,
          }}
        >
          <Activity size={24} color="#3B82F6" />
          <Text
            style={{
              color: "#3B82F6",
              fontSize: 12,
              fontWeight: "600",
              marginTop: 4,
            }}
          >
            Generation
          </Text>
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 20,
              fontWeight: "bold",
              marginTop: 4,
            }}
          >
            {generation}
          </Text>
        </LinearGradient>
      </Animated.View>

      <Animated.View
        style={{
          alignItems: "center",
          transform: [{ scale: isGenerating ? pulseAnim : 1 }],
        }}
      >
        <LinearGradient
          colors={["rgba(16, 185, 129, 0.2)", "rgba(16, 185, 129, 0.1)"]}
          style={{
            paddingVertical: 16,
            paddingHorizontal: 20,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: "rgba(16, 185, 129, 0.3)",
            alignItems: "center",
            minWidth: 100,
          }}
        >
          <Target size={24} color="#10B981" />
          <Text
            style={{
              color: "#10B981",
              fontSize: 12,
              fontWeight: "600",
              marginTop: 4,
            }}
          >
            Best Fitness
          </Text>
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 20,
              fontWeight: "bold",
              marginTop: 4,
            }}
          >
            {Math.round(fitness)}%
          </Text>
        </LinearGradient>
      </Animated.View>
    </View>
  );
};

// Floating DNA Helix Animation
const DNAHelix = ({ delay = 0 }) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setTimeout(() => {
      Animated.loop(
        Animated.parallel([
          Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 4000,
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(translateY, {
              toValue: -20,
              duration: 2000,
              useNativeDriver: true,
            }),
            Animated.timing(translateY, {
              toValue: 20,
              duration: 2000,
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
        right: 20,
        top: 100,
        transform: [{ rotate: rotation }, { translateY }],
        opacity: 0.3,
      }}
    >
      <Cpu size={40} color="#8B5CF6" />
    </Animated.View>
  );
};

export default function GenerateScreen() {
  const insets = useSafeAreaInsets();
  const {
    generationParams,
    updateGenerationParams,
    isGenerating,
    generationProgress,
    currentGeneration,
    bestFitness,
    startGeneration,
  } = useTimetableStore();

  const [showSuccess, setShowSuccess] = useState(false);
  const successAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isGenerating && generationProgress === 100 && currentGeneration > 0) {
      setShowSuccess(true);
      Animated.spring(successAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();
    }
  }, [isGenerating, generationProgress]);

  const handleGenerate = () => {
    setShowSuccess(false);
    successAnim.setValue(0);
    startGeneration();
  };

  const handleViewTimetable = () => {
    router.push("/(tabs)/timetable");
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

      {/* Floating DNA Helix */}
      <DNAHelix delay={0} />
      <DNAHelix delay={2000} />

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
            <Zap size={32} color="#F59E0B" style={{ marginRight: 12 }} />
            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",
                color: "#FFFFFF",
                textAlign: "center",
              }}
            >
              Generate Timetable
            </Text>
          </View>
          <Text
            style={{
              fontSize: 16,
              color: "rgba(255, 255, 255, 0.7)",
              textAlign: "center",
            }}
          >
            Configure genetic algorithm parameters
          </Text>
        </View>

        {/* Parameters Section */}
        {!isGenerating && !showSuccess && (
          <View style={{ marginBottom: 32 }}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "bold",
                color: "#FFFFFF",
                marginBottom: 24,
                textAlign: "center",
              }}
            >
              Algorithm Parameters
            </Text>

            <ParameterSlider
              label="Population Size"
              value={generationParams.populationSize}
              min={50}
              max={200}
              step={10}
              onChange={(value) =>
                updateGenerationParams({ populationSize: value })
              }
              icon={Users}
              color="#3B82F6"
            />

            <ParameterSlider
              label="Mutation Rate"
              value={generationParams.mutationRate * 100}
              min={1}
              max={30}
              step={1}
              onChange={(value) =>
                updateGenerationParams({ mutationRate: value / 100 })
              }
              unit="%"
              icon={TrendingUp}
              color="#10B981"
            />

            <ParameterSlider
              label="Crossover Rate"
              value={generationParams.crossoverRate * 100}
              min={50}
              max={95}
              step={5}
              onChange={(value) =>
                updateGenerationParams({ crossoverRate: value / 100 })
              }
              unit="%"
              icon={Activity}
              color="#F59E0B"
            />

            <ParameterSlider
              label="Max Generations"
              value={generationParams.maxGenerations}
              min={100}
              max={1000}
              step={50}
              onChange={(value) =>
                updateGenerationParams({ maxGenerations: value })
              }
              icon={Target}
              color="#8B5CF6"
            />

            <ParameterSlider
              label="Elitism Rate"
              value={generationParams.elitismRate * 100}
              min={5}
              max={30}
              step={5}
              onChange={(value) =>
                updateGenerationParams({ elitismRate: value / 100 })
              }
              unit="%"
              icon={Settings}
              color="#EF4444"
            />
          </View>
        )}

        {/* Generation Progress */}
        {(isGenerating || showSuccess) && (
          <View style={{ alignItems: "center", marginBottom: 32 }}>
            <ProgressRing
              progress={generationProgress}
              size={160}
              strokeWidth={12}
              color={showSuccess ? "#10B981" : "#8B5CF6"}
            />

            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                color: "#FFFFFF",
                marginTop: 16,
                textAlign: "center",
              }}
            >
              {isGenerating
                ? "Generating Timetable..."
                : "Generation Complete!"}
            </Text>

            <Text
              style={{
                fontSize: 14,
                color: "rgba(255, 255, 255, 0.7)",
                marginTop: 4,
                textAlign: "center",
              }}
            >
              {isGenerating
                ? "Optimizing schedule using genetic algorithm"
                : "Your optimal timetable is ready to view"}
            </Text>

            <GenerationStats
              generation={currentGeneration}
              fitness={bestFitness}
              isGenerating={isGenerating}
            />
          </View>
        )}

        {/* Success Message */}
        {showSuccess && (
          <Animated.View
            style={{
              opacity: successAnim,
              transform: [
                {
                  scale: successAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1],
                  }),
                },
              ],
              marginBottom: 24,
            }}
          >
            <LinearGradient
              colors={["rgba(16, 185, 129, 0.2)", "rgba(16, 185, 129, 0.1)"]}
              style={{
                borderRadius: 16,
                borderWidth: 1,
                borderColor: "rgba(16, 185, 129, 0.3)",
                padding: 20,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  color: "#10B981",
                  marginBottom: 8,
                }}
              >
                🎉 Success!
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  color: "rgba(255, 255, 255, 0.8)",
                  textAlign: "center",
                  lineHeight: 20,
                }}
              >
                Your timetable has been generated with {Math.round(bestFitness)}
                % fitness score. The algorithm found an optimal solution in{" "}
                {currentGeneration} generations.
              </Text>
            </LinearGradient>
          </Animated.View>
        )}

        {/* Action Buttons */}
        <View style={{ marginTop: "auto" }}>
          {!isGenerating && !showSuccess && (
            <TouchableOpacity
              onPress={handleGenerate}
              style={{
                backgroundColor: "#F59E0B",
                borderRadius: 16,
                paddingVertical: 18,
                paddingHorizontal: 24,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#F59E0B",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
              }}
            >
              <Play size={24} color="#FFFFFF" style={{ marginRight: 12 }} />
              <Text
                style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "bold" }}
              >
                Start Generation
              </Text>
            </TouchableOpacity>
          )}

          {showSuccess && (
            <View style={{ flexDirection: "row" }}>
              <TouchableOpacity
                onPress={handleGenerate}
                style={{
                  flex: 1,
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: 16,
                  paddingVertical: 16,
                  marginRight: 12,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}
                >
                  Generate Again
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleViewTimetable}
                style={{
                  flex: 1,
                  backgroundColor: "#10B981",
                  borderRadius: 16,
                  paddingVertical: 16,
                  marginLeft: 12,
                  alignItems: "center",
                  flexDirection: "row",
                  justifyContent: "center",
                }}
              >
                <Calendar
                  size={20}
                  color="#FFFFFF"
                  style={{ marginRight: 8 }}
                />
                <Text
                  style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}
                >
                  View Timetable
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
