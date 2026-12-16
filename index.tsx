import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type CounterState = { value: number; presses: number };
const steps = [1, 5, 10] as const;
type Step = (typeof steps)[number];

export default function Index() {
  const [counter, setCounter] = useState<CounterState>({ value: 0, presses: 0 });
  const [step, setStep] = useState<Step>(1);
  const reachedLimit = counter.value >= 10;

  function increase() {
    setCounter((current) => ({
      value: Math.min(10, current.value + step),
      presses: current.presses + 1,
    }));
  }

  function decrease() {
    setCounter((current) => ({
      value: Math.max(0, current.value - step),
      presses: current.presses + 1,
    }));
  }

  function reset() {
    setCounter((current) => ({ ...current, value: 0 }));
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.topRow}>
          <View style={styles.brandIcon}>
            <Ionicons name="options-outline" size={21} color="#32634d" />
          </View>
          <Text style={styles.topLabel}>DƏRS 5  ·  STATE VƏ HADİSƏLƏR</Text>
        </View>

        <Text style={styles.title}>Sayğac</Text>
        <Text style={styles.subtitle}>Addımı seç, sonra rəqəmi artır və ya azalt.</Text>

        <View style={[styles.counterCard, reachedLimit && styles.counterCardLimit]}>
          <Text style={styles.counterCaption}>HAZIRKI DƏYƏR</Text>
          <Text style={[styles.value, reachedLimit && styles.valueLimit]}>{counter.value}</Text>
          <View style={[styles.statusPill, reachedLimit && styles.statusPillLimit]}>
            <View style={[styles.statusDot, reachedLimit && styles.statusDotLimit]} />
            <Text style={[styles.statusText, reachedLimit && styles.statusTextLimit]}>
              {reachedLimit ? "Yuxarı həddə çatdı" : "Davam edə bilərsən"}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>ADDIMI SEÇ</Text>
        <View style={styles.stepRow}>
          {steps.map((option) => {
            const selected = step === option;
            return (
              <Pressable
                key={option}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => setStep(option)}
                android_ripple={{ color: "#dce9df" }}
                style={({ pressed }) => [styles.stepButton, selected && styles.stepButtonSelected, pressed && styles.pressed]}
              >
                <Text style={[styles.stepNumber, selected && styles.stepNumberSelected]}>{option}</Text>
                <Text style={[styles.stepCaption, selected && styles.stepCaptionSelected]}>addım</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Rəqəmi ${step} azalt`}
            onPress={decrease}
            android_ripple={{ color: "#dce9df" }}
            style={({ pressed }) => [styles.adjustButton, pressed && styles.pressed]}
          >
            <Ionicons name="remove" size={25} color="#32634d" />
            <Text style={styles.adjustLabel}>Azalt</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Rəqəmi ${step} artır`}
            accessibilityState={{ disabled: reachedLimit }}
            disabled={reachedLimit}
            onPress={increase}
            android_ripple={{ color: "#ffffff55" }}
            style={({ pressed }) => [styles.adjustButton, styles.increaseButton, reachedLimit && styles.increaseDisabled, pressed && !reachedLimit && styles.pressed]}
          >
            <Ionicons name="add" size={25} color={reachedLimit ? "#9ca69f" : "#ffffff"} />
            <Text style={[styles.adjustLabel, styles.increaseLabel, reachedLimit && styles.increaseLabelDisabled]}>Artır</Text>
          </Pressable>
        </View>

        {counter.value !== 0 && (
          <Pressable
            accessibilityRole="button"
            onPress={reset}
            style={({ pressed }) => [styles.resetButton, pressed && styles.pressed]}
          >
            <Ionicons name="refresh-outline" size={17} color="#758078" />
            <Text style={styles.resetText}>Sıfırla</Text>
          </Pressable>
        )}

        <View style={styles.footerCard}>
          <View style={styles.footerIcon}>
            <Ionicons name="finger-print-outline" size={20} color="#32634d" />
          </View>
          <View style={styles.footerCopy}>
            <Text style={styles.footerTitle}>Düymə basılmaları</Text>
            <Text style={styles.footerHint}>Artır və azalt düymələri</Text>
          </View>
          <Text style={styles.pressCount}>{counter.presses}</Text>
        </View>

        <Text style={styles.note}>Rəqəm 0–10 aralığında qalır. Addım seçimi rəqəmi və klik sayını dəyişmir.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f4f6f2" },
  page: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 17, paddingBottom: 32 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 27 },
  brandIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: "#e5eee6", alignItems: "center", justifyContent: "center" },
  topLabel: { color: "#7b887e", fontSize: 10, letterSpacing: 1.15, fontWeight: "700" },
  title: { color: "#20352a", fontSize: 30, fontWeight: "800", letterSpacing: -0.6 },
  subtitle: { color: "#7e8981", fontSize: 14, lineHeight: 21, marginTop: 6, marginBottom: 23 },
  counterCard: { alignItems: "center", justifyContent: "center", minHeight: 205, borderRadius: 26, backgroundColor: "#eaf1eb", borderWidth: 1, borderColor: "#dce8de", paddingVertical: 24 },
  counterCardLimit: { backgroundColor: "#fff0ed", borderColor: "#f2d5cf" },
  counterCaption: { color: "#7c8b80", fontSize: 10, letterSpacing: 1.6, fontWeight: "700" },
  value: { color: "#2f684b", fontSize: 82, lineHeight: 96, fontWeight: "800", marginTop: 4 },
  valueLimit: { color: "#d54b42" },
  statusPill: { flexDirection: "row", alignItems: "center", gap: 7, backgroundColor: "#f7fbf7", borderRadius: 20, paddingHorizontal: 11, paddingVertical: 7, marginTop: 5 },
  statusPillLimit: { backgroundColor: "#fff8f6" },
  statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#4f9568" },
  statusDotLimit: { backgroundColor: "#d54b42" },
  statusText: { color: "#557360", fontSize: 11, fontWeight: "600" },
  statusTextLimit: { color: "#b84740" },
  sectionLabel: { color: "#7d8980", fontSize: 10, letterSpacing: 1.35, fontWeight: "700", marginTop: 25, marginBottom: 10 },
  stepRow: { flexDirection: "row", gap: 10 },
  stepButton: { flex: 1, minHeight: 63, borderRadius: 16, backgroundColor: "#ffffff", borderWidth: 1, borderColor: "#e6eae5", alignItems: "center", justifyContent: "center", overflow: "hidden" },
  stepButtonSelected: { backgroundColor: "#e6f0e8", borderColor: "#8aaf94" },
  stepNumber: { color: "#56645a", fontSize: 17, fontWeight: "700" },
  stepNumberSelected: { color: "#2f684b" },
  stepCaption: { color: "#98a199", fontSize: 10, marginTop: 1 },
  stepCaptionSelected: { color: "#54735c" },
  actions: { flexDirection: "row", gap: 12, marginTop: 19 },
  adjustButton: { flex: 1, height: 58, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7, borderRadius: 17, backgroundColor: "#ffffff", borderWidth: 1, borderColor: "#dce4dc", overflow: "hidden" },
  increaseButton: { backgroundColor: "#32634d", borderColor: "#32634d" },
  increaseDisabled: { backgroundColor: "#e4e7e4", borderColor: "#e4e7e4" },
  adjustLabel: { color: "#32634d", fontSize: 14, fontWeight: "700" },
  increaseLabel: { color: "#ffffff" },
  increaseLabelDisabled: { color: "#9ca69f" },
  pressed: { opacity: 0.7 },
  resetButton: { alignSelf: "center", flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 11, marginTop: 8 },
  resetText: { color: "#758078", fontSize: 12, fontWeight: "600" },
  footerCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#ffffff", borderRadius: 18, padding: 15, marginTop: 23, borderWidth: 1, borderColor: "#e9ede8" },
  footerIcon: { width: 38, height: 38, alignItems: "center", justifyContent: "center", borderRadius: 13, backgroundColor: "#edf3ee", marginRight: 11 },
  footerCopy: { flex: 1 },
  footerTitle: { color: "#34463a", fontSize: 12, fontWeight: "700" },
  footerHint: { color: "#929b94", fontSize: 10, marginTop: 3 },
  pressCount: { color: "#32634d", fontSize: 19, fontWeight: "800", paddingHorizontal: 5 },
  note: { color: "#9aa39b", fontSize: 10, lineHeight: 15, textAlign: "center", marginTop: 14, paddingHorizontal: 4 },
});
