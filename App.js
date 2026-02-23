import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Dimensions,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  Play,
  Pause,
  RotateCcw,
  Timer,
  Clock,
  ChevronRight
} from "lucide-react-native";
import {
  useFonts,
  Outfit_400Regular,
  Outfit_600SemiBold,
  Outfit_700Bold
} from "@expo-google-fonts/outfit";
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

const { width } = Dimensions.get("window");

const App = () => {
  const [fontsLoaded] = useFonts({
    Outfit_400Regular,
    Outfit_600SemiBold,
    Outfit_700Bold,
  });

  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const resetTime = () => {
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    return {
      min: minutes < 10 ? `0${minutes}` : `${minutes}`,
      sec: seconds < 10 ? `0${seconds}` : `${seconds}`,
      ms: milliseconds < 10 ? `0${milliseconds}` : `${milliseconds}`,
    };
  };

  if (!fontsLoaded) return null;

  const formatted = formatTime(time);

  return (
    <LinearGradient
      colors={["#0F172A", "#1E293B", "#334155"]}
      style={styles.gradient}
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <Timer color="#38BDF8" size={28} />
          </View>
          <Text style={styles.heading}>STOPWATCH</Text>
          <Text style={styles.subHeading}>Precision Timing</Text>
        </View>

        {/* Timer Display */}
        <View style={styles.timerContainer}>
          <View style={styles.glassCircle}>
            <View style={styles.timeWrapper}>
              <Text style={styles.timeMain}>{formatted.min}:{formatted.sec}</Text>
              <Text style={styles.timeMs}>.{formatted.ms}</Text>
            </View>
            <View style={styles.innerRing} />
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity
            style={[styles.controlButton, styles.resetButton]}
            onPress={resetTime}
            activeOpacity={0.7}
          >
            <RotateCcw color="#94A3B8" size={24} />
            <Text style={styles.resetText}>RESET</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, isRunning ? styles.stopButton : styles.startButton]}
            onPress={() => setIsRunning(!isRunning)}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={isRunning ? ["#EF4444", "#DC2626"] : ["#0EA5E9", "#2563EB"]}
              style={styles.actionGradient}
            >
              {isRunning ? <Pause color="#fff" size={32} /> : <Play color="#fff" fill="#fff" size={32} />}
            </LinearGradient>
          </TouchableOpacity>

          <View style={[styles.controlButton, { opacity: 0 }]} />
        </View>

        {/* Footer info */}
        <View style={styles.footer}>
          <Clock color="rgba(255,255,255,0.3)" size={16} />
          <Text style={styles.footerText}>Assignment 2 • Task 3</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 40,
  },
  header: {
    alignItems: "center",
    marginTop: 20,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(56, 189, 248, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(56, 189, 248, 0.2)",
  },
  heading: {
    fontSize: 32,
    fontFamily: "Outfit_700Bold",
    color: "#F8FAFC",
    letterSpacing: 4,
  },
  subHeading: {
    fontSize: 14,
    fontFamily: "Outfit_400Regular",
    color: "#94A3B8",
    marginTop: 4,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  timerContainer: {
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  glassCircle: {
    width: width * 0.75,
    height: width * 0.75,
    borderRadius: (width * 0.75) / 2,
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 30,
  },
  innerRing: {
    position: "absolute",
    width: width * 0.65,
    height: width * 0.65,
    borderRadius: (width * 0.65) / 2,
    borderWidth: 1,
    borderColor: "rgba(56, 189, 248, 0.1)",
    borderStyle: "dashed",
  },
  timeWrapper: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  timeMain: {
    fontSize: 64,
    fontFamily: "Outfit_700Bold",
    color: "#fff",
  },
  timeMs: {
    fontSize: 28,
    fontFamily: "Outfit_600SemiBold",
    color: "#38BDF8",
    width: 45,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    width: "100%",
    paddingHorizontal: 40,
    marginBottom: 40,
  },
  controlButton: {
    width: 80,
    height: 80,
    justifyContent: "center",
    alignItems: "center",
  },
  startButton: {
    width: 90,
    height: 90,
  },
  stopButton: {
    width: 90,
    height: 90,
  },
  actionGradient: {
    width: "100%",
    height: "100%",
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#0EA5E9",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  resetButton: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 20,
    gap: 4,
  },
  resetText: {
    fontSize: 10,
    fontFamily: "Outfit_700Bold",
    color: "#94A3B8",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    opacity: 0.5,
  },
  footerText: {
    color: "#fff",
    fontFamily: "Outfit_400Regular",
    fontSize: 12,
  }
});

export default App;
