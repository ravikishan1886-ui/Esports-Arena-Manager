import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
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

export default function Onboarding() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { signIn } = useApp();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = () => {
    if (phone.length !== 10) return;
    setStep("otp");
  };

  const verify = async () => {
    if (otp.length !== 4) return;
    setLoading(true);
    await signIn(`+91 ${phone}`, name || undefined);
    setLoading(false);
    router.replace("/" as never);
  };

  const continueGoogle = async () => {
    setLoading(true);
    await signIn("Google Account", "Player");
    setLoading(false);
    router.replace("/" as never);
  };

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const botPad = Platform.OS === "web" ? Math.max(insets.bottom, 34) : insets.bottom + 12;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={["#FF4655", "#0A0E1A"]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroBg}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <View style={[styles.head, { paddingTop: topPad + 36 }]}>
          <View style={styles.logoBox}>
            <LinearGradient
              colors={["#FF4655", "#00F0FF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.logoRing}
            >
              <View style={styles.logoInner}>
                <Feather name="target" size={28} color="#FF4655" />
              </View>
            </LinearGradient>
          </View>
          <Text style={styles.brand}>BATTLE ARENA</Text>
          <Text style={styles.tag}>Real tournaments. Real prizes.</Text>
        </View>

        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              paddingBottom: botPad + 16,
            },
          ]}
        >
          {step === "phone" ? (
            <>
              <Text style={[styles.title, { color: colors.text }]}>
                Sign in to compete
              </Text>
              <Text style={[styles.sub, { color: colors.mutedForeground }]}>
                We'll send a 4-digit OTP to verify your number.
              </Text>

              <Field label="Your name (optional)">
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Gamer tag"
                  placeholderTextColor={colors.textDim}
                  style={[styles.input, { color: colors.text }]}
                />
              </Field>

              <Field label="Mobile number">
                <View
                  style={[
                    styles.phoneRow,
                    { borderColor: colors.border, backgroundColor: colors.surface },
                  ]}
                >
                  <Text
                    style={{
                      color: colors.text,
                      fontFamily: "Inter_700Bold",
                      fontSize: 16,
                      marginRight: 8,
                    }}
                  >
                    +91
                  </Text>
                  <TextInput
                    value={phone}
                    onChangeText={(v) => setPhone(v.replace(/[^0-9]/g, "").slice(0, 10))}
                    placeholder="9876543210"
                    placeholderTextColor={colors.textDim}
                    keyboardType="phone-pad"
                    style={{
                      flex: 1,
                      color: colors.text,
                      fontFamily: "Inter_700Bold",
                      fontSize: 16,
                      letterSpacing: 1,
                    }}
                  />
                </View>
              </Field>

              <PrimaryButton
                label="Send OTP"
                onPress={sendOtp}
                disabled={phone.length !== 10}
                iconRight={<Feather name="arrow-right" size={18} color="#fff" />}
              />

              <View style={styles.divider}>
                <View style={[styles.line, { backgroundColor: colors.border }]} />
                <Text style={{ color: colors.textDim, fontFamily: "Inter_600SemiBold", fontSize: 11 }}>
                  OR
                </Text>
                <View style={[styles.line, { backgroundColor: colors.border }]} />
              </View>

              <Pressable
                onPress={continueGoogle}
                style={[
                  styles.googleBtn,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                ]}
              >
                <View style={styles.googleG}>
                  <Text style={{ color: "#fff", fontFamily: "Inter_700Bold" }}>G</Text>
                </View>
                <Text style={{ color: colors.text, fontFamily: "Inter_700Bold", fontSize: 14 }}>
                  Continue with Google
                </Text>
              </Pressable>

              <Text style={[styles.terms, { color: colors.textDim }]}>
                By continuing you agree to our Terms & Privacy. 18+ only.
              </Text>
            </>
          ) : (
            <>
              <Text style={[styles.title, { color: colors.text }]}>Verify OTP</Text>
              <Text style={[styles.sub, { color: colors.mutedForeground }]}>
                Sent to +91 {phone}.{" "}
                <Text style={{ color: colors.accent }}>Use 1234 for demo.</Text>
              </Text>

              <View
                style={[
                  styles.phoneRow,
                  { borderColor: colors.border, backgroundColor: colors.surface, marginTop: 8 },
                ]}
              >
                <TextInput
                  value={otp}
                  onChangeText={(v) => setOtp(v.replace(/[^0-9]/g, "").slice(0, 4))}
                  placeholder="• • • •"
                  placeholderTextColor={colors.textDim}
                  keyboardType="number-pad"
                  style={{
                    flex: 1,
                    color: colors.text,
                    fontFamily: "Inter_700Bold",
                    fontSize: 22,
                    letterSpacing: 12,
                    textAlign: "center",
                  }}
                />
              </View>

              <PrimaryButton
                label="Verify & Continue"
                loading={loading}
                disabled={otp.length !== 4}
                onPress={verify}
              />
              <Pressable onPress={() => setStep("phone")} style={{ alignSelf: "center", padding: 8 }}>
                <Text style={{ color: colors.mutedForeground, fontFamily: "Inter_600SemiBold" }}>
                  Change number
                </Text>
              </Pressable>
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  const colors = useColors();
  return (
    <View style={{ gap: 6 }}>
      <Text
        style={{
          color: colors.mutedForeground,
          fontFamily: "Inter_600SemiBold",
          fontSize: 11,
          letterSpacing: 1,
        }}
      >
        {label.toUpperCase()}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  heroBg: { ...StyleSheet.absoluteFillObject, height: 360 },
  head: {
    paddingHorizontal: 20,
    alignItems: "center",
    gap: 14,
  },
  logoBox: { alignItems: "center" },
  logoRing: {
    width: 80,
    height: 80,
    borderRadius: 22,
    padding: 3,
  },
  logoInner: {
    flex: 1,
    backgroundColor: "#0A0E1A",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  brand: {
    color: "#fff",
    fontFamily: "Inter_700Bold",
    fontSize: 30,
    letterSpacing: 4,
  },
  tag: {
    color: "rgba(255,255,255,0.85)",
    fontFamily: "Inter_500Medium",
    fontSize: 14,
  },
  sheet: {
    marginTop: "auto",
    padding: 24,
    paddingTop: 28,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    gap: 14,
  },
  title: { fontFamily: "Inter_700Bold", fontSize: 22 },
  sub: { fontFamily: "Inter_500Medium", fontSize: 13, marginBottom: 4 },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "transparent",
    backgroundColor: "rgba(255,255,255,0.05)",
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 8,
  },
  line: { flex: 1, height: 1 },
  googleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  googleG: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#4285F4",
    alignItems: "center",
    justifyContent: "center",
  },
  terms: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    textAlign: "center",
    marginTop: 6,
  },
});
