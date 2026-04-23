import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Pressable } from "@/components/Pressable";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useApp } from "@/contexts/AppContext";
import { useColors } from "@/hooks/useColors";

const PRESETS = [50, 100, 250, 500, 1000, 2000];

const METHODS = [
  { id: "upi", label: "UPI", icon: "smartphone" as const, sub: "Any UPI app" },
  { id: "phonepe", label: "PhonePe", icon: "credit-card" as const, sub: "Instant" },
  { id: "paytm", label: "Paytm Wallet", icon: "dollar-sign" as const, sub: "1 click" },
  { id: "card", label: "Debit / Credit Card", icon: "credit-card" as const, sub: "Visa, Master, Rupay" },
];

export default function AddMoney() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addMoney } = useApp();
  const [amount, setAmount] = useState("100");
  const [method, setMethod] = useState("upi");
  const [busy, setBusy] = useState(false);

  const onPay = async () => {
    const amt = Number(amount);
    if (!amt || amt < 10) {
      const msg = "Minimum amount is ₹10";
      if (Platform.OS === "web") window.alert(msg);
      else Alert.alert("Invalid amount", msg);
      return;
    }
    setBusy(true);
    setTimeout(async () => {
      const m = METHODS.find((x) => x.id === method)!;
      await addMoney(amt, m.label);
      setBusy(false);
      router.back();
      if (Platform.OS === "web")
        window.alert(`₹${amt} added via ${m.label}`);
      else Alert.alert("Success", `₹${amt} added via ${m.label}`);
    }, 700);
  };

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={[styles.root, { backgroundColor: colors.background }]}
    >
      <View style={[styles.head, { paddingTop: topPad + 8 }]}>
        <Pressable
          onPress={() => router.back()}
          style={[styles.iconBtn, { backgroundColor: colors.surface }]}
        >
          <Feather name="x" size={20} color={colors.text} />
        </Pressable>
        <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 18 }}>
          Add Money
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={{ paddingHorizontal: 20 }}>
          <View
            style={[
              styles.amount,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_600SemiBold", fontSize: 11, letterSpacing: 1 }}>
              ENTER AMOUNT
            </Text>
            <View style={styles.amtRow}>
              <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 36 }}>₹</Text>
              <TextInput
                value={amount}
                onChangeText={(v) => setAmount(v.replace(/[^0-9]/g, "").slice(0, 6))}
                keyboardType="number-pad"
                placeholder="0"
                placeholderTextColor={colors.textDim}
                style={{
                  flex: 1,
                  color: colors.text,
                  fontFamily: "Inter_700Bold",
                  fontSize: 48,
                  letterSpacing: -1,
                  padding: 0,
                }}
              />
            </View>
            <View style={styles.presetRow}>
              {PRESETS.map((p) => (
                <Pressable
                  key={p}
                  onPress={() => setAmount(String(p))}
                  style={[
                    styles.preset,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 13 }}>
                    +₹{p}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <Text
            style={{
              color: colors.text,
              fontFamily: "Inter_700Bold",
              fontSize: 15,
              marginTop: 22,
              marginBottom: 10,
            }}
          >
            Payment Method
          </Text>

          <View style={{ gap: 10 }}>
            {METHODS.map((m) => {
              const active = method === m.id;
              return (
                <Pressable
                  key={m.id}
                  onPress={() => setMethod(m.id)}
                  style={[
                    styles.method,
                    {
                      backgroundColor: colors.card,
                      borderColor: active ? colors.primary : colors.border,
                      borderWidth: active ? 2 : 1,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.mIcon,
                      { backgroundColor: `${colors.accent}1F` },
                    ]}
                  >
                    <Feather name={m.icon} size={18} color={colors.accent} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 15 }}>
                      {m.label}
                    </Text>
                    <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_500Medium", fontSize: 12 }}>
                      {m.sub}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.radio,
                      {
                        borderColor: active ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    {active ? (
                      <View style={[styles.radioDot, { backgroundColor: colors.primary }]} />
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            paddingBottom: insets.bottom + 12,
          },
        ]}
      >
        <PrimaryButton
          label={`Add ₹${amount || "0"}`}
          onPress={onPay}
          loading={busy}
          iconLeft={<Feather name="lock" size={16} color="#fff" />}
        />
        <Text
          style={{
            color: colors.textDim,
            fontFamily: "Inter_500Medium",
            fontSize: 11,
            textAlign: "center",
            marginTop: 8,
          }}
        >
          Secured payments. 100% encrypted.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  head: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  amount: {
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    gap: 14,
  },
  amtRow: { flexDirection: "row", alignItems: "center" },
  presetRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  preset: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  method: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 16,
  },
  mIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  radioDot: { width: 10, height: 10, borderRadius: 5 },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 14,
    borderTopWidth: 1,
  },
});
